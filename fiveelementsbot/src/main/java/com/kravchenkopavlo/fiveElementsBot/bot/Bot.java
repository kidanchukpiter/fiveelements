package com.kravchenkopavlo.fiveElementsBot.bot;

import com.kravchenkopavlo.fiveElementsBot.lang.Language;
import com.kravchenkopavlo.fiveElementsBot.entity.Person;
import com.kravchenkopavlo.fiveElementsBot.entity.Session;
import com.kravchenkopavlo.fiveElementsBot.lang.Literals;
import org.telegram.telegrambots.bots.TelegramLongPollingBot;
import org.telegram.telegrambots.meta.api.methods.send.SendMessage;
import org.telegram.telegrambots.meta.api.objects.Update;
import org.telegram.telegrambots.meta.api.objects.User;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.InlineKeyboardMarkup;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.ReplyKeyboardMarkup;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.ReplyKeyboardRemove;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.buttons.InlineKeyboardButton;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.buttons.KeyboardRow;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.stream.Collectors;

public class Bot extends TelegramLongPollingBot {

    private final String token;
    private final String username;

    @Override public String getBotToken() { return token; }
    @Override public String getBotUsername() { return username; }

    private final ConcurrentHashMap<Long, Session> sessions;
    private final ExecutorService executorService;

    public Bot(String token,
               String username) {
        this.token = token;
        this.username = username;
        this.sessions = new ConcurrentHashMap<>();
        this.executorService = Executors.newSingleThreadExecutor();
    }

    @Override
    public void onUpdateReceived(Update update) {
        try {
            final User senderUser = update.hasMessage() ? update.getMessage().getFrom()
                    : update.hasCallbackQuery() ? update.getCallbackQuery().getFrom()
                    : null;
            if (senderUser == null) {
                return;
            }

            sessions.compute(senderUser.getId(), (id, olSession) -> {
                final Session session;
                if (olSession == null) {
                    final Person sender = meetNewPerson(senderUser);
                    session = startNewSession(sender);
                } else {
                    session = olSession;
                }

                switch (session.getStage()) {
                    case FIRST_MEETING: {
                        if (isMessageWithText(update)) {
                            showStartText(session);
                        } else if (isButtonClick(update)) {
                            final String data = update.getCallbackQuery().getData();
                            switch (data) {
                                case "ROADMAP" -> {
                                    showRoadMap(session);
                                    session.setStage(StageName.ROADMAP);
                                }
                                case null -> throw new IllegalStateException("Unexpected callback query data: " + data);
                                default -> {
                                    final Language language = Language.valueOf(data);
                                    session.setLanguage(language);
                                    showStartText(session);
                                }
                            }
                        }
                        break;
                    }
                    case ROADMAP: {
                        if (isButtonClick(update)) {
                            if (update.getCallbackQuery().getData().equals("START")) {
                                session.setAnswers("");
                                showNextQuestion(session);
                                session.setStage(StageName.ANSWER);
                            }
                        }
                        break;
                    }
                    case ANSWER: {
                        if (isMessageWithText(update)) {
                            handleAnswer(session, update);
                        }
                    }
                    break;
                }
                return session;
            });
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private void showStartText(Session session) {
        final SendMessage sm = new SendMessage();
        sm.setChatId(session.getPerson().getTelegramId());
        sm.setText(session.getLanguage().getLiterals().getStartText());
        sm.setParseMode("HTML");
        final String langButtons = Arrays.stream(Language.values())
                .filter(l -> l != session.getLanguage())
                .map(l -> l.name() + "%data%" + l.name())
                .collect(Collectors.joining("%btn%"));
        sm.setReplyMarkup(makeInlineKeyboard(langButtons + "%row%" + session.getLanguage().getLiterals().getGoAhead() + "%data%ROADMAP"));
        executorService.submit(() -> execute(sm));
    }

    private void showRoadMap(Session session) {
        final Literals literals = session.getLanguage().getLiterals();
        final SendMessage sm = new SendMessage();
        sm.setChatId(session.getPerson().getTelegramId());
        sm.setText(literals.getRoadMapMsgText());
        sm.setParseMode("HTML");
        sm.setReplyMarkup(makeInlineKeyboard(literals.getRoadMapBtnText() + "%data%START"));
        executorService.submit(() -> execute(sm));
    }

    private void showNextQuestion(Session session) {
        final Literals literals = session.getLanguage().getLiterals();
        final SendMessage sm = new SendMessage();
        sm.setChatId(session.getPerson().getTelegramId());
        sm.setParseMode("HTML");
        final int currentQuestion = session.answers.length();
        final String msgText = String.format(literals.getNextQuestionTextFormat(), currentQuestion + 1, literals.getQuestion(currentQuestion));
        sm.setText(msgText);
        final List<String> answers = literals.getAnswers();
        sm.setReplyMarkup(makeReplyKeyboard(answers.get(0) + "%btn%" + answers.get(1) + "%row%" +answers.get(2) + "%btn%" + answers.get(3)));
        executorService.submit(() -> execute(sm));
    }

    private void handleAnswer(final Session session, Update update) {
        final int answer = session.getLanguage().getLiterals().getAnswers().indexOf(update.getMessage().getText());
        session.answers = session.answers + answer;
        if (session.answers.length() >= 50) {
            showTestResults(session);
        } else {
            showNextQuestion(session);
        }
    }

    private void showTestResults(Session session) {
        final Literals literals = session.getLanguage().getLiterals();
        final Map<String,Double> resultsMap = new TreeMap<>();
        for (int i = 0; i < 50; i++) {
            final Double got = literals.getWeight(i) * Double.parseDouble(session.answers.substring(i, i + 1));
            final String element = literals.getElement(i);
            resultsMap.merge(element, got, Double::sum);
        }

        final StringBuilder sb = new StringBuilder();
        sb.append("<b>").append(literals.getResultsChart()).append(":</b> \n");
        resultsMap.forEach((element, value) -> {
            sb.append(String.format("<code>%-12s: %-30s (%.0f%%)</code>\n",
                    element,
                    "|".repeat((int)Math.round(value)),
                    (value / 0.3d)));
        });

        Double mid = resultsMap.values().stream().mapToDouble(Double::doubleValue).sum();
        final Double middle = mid / 5;
        sb.append(String.format("<code>%-12s: %-30s (%.0f%%)</code>\n",
                literals.getAverage(),
                " ".repeat((int)(middle - middle % 1))+"|",
                (middle / 0.3d)));

        sb.append("\n");
        if ((middle / 30d) < 0.25) sb.append(literals.getLowExpressionOfAllElements());
        else if ((middle / 30d) > 0.75) sb.append(literals.getHighExpressionOfAllElements());
        else sb.append(literals.getNormalExpressionOfAllElements());

        resultsMap.forEach((element, value) -> {
            final Double delta = value / middle;
            if (delta >= 1.5) sb.append(String.format(literals.getClearlyExcessiveFormat(), element));
            else if (delta >= 1.25) sb.append(String.format(literals.getPossiblyExcessiveFormat(), element));
            if (delta <= 0.5) sb.append(String.format(literals.getClearlyInsufficientFormat(), element));
            else if (delta <= 0.75) sb.append(String.format(literals.getPossiblyInsufficientFormat(), element));
        });

        sb.append(literals.getRestartMessage());

        final SendMessage sm = new SendMessage();
        sm.setChatId(session.getPerson().getTelegramId());
        sm.setText(sb.toString());
        sm.setParseMode("HTML");
        sm.setReplyMarkup(new ReplyKeyboardRemove(true));
        session.setStage(StageName.FIRST_MEETING);
        executorService.submit(() -> execute(sm));
    }

    private boolean isButtonClick(Update update) {
        return update.hasCallbackQuery() && update.getCallbackQuery().getData() != null;
    }

    private boolean isMessageWithText(Update update) {
        return update.hasMessage() && update.getMessage().hasText();
    }

    private Person meetNewPerson(User senderUser) {
        final Person sender = new Person();
        sender.setTelegramId(senderUser.getId());
        sender.setTelegramUserName(senderUser.getUserName());
        sender.setTelegramFirstName(senderUser.getFirstName());
        sender.setTelegramLastName(senderUser.getLastName());
        return sender;
    }

    private Session startNewSession(Person sender) {
        Session session = new Session();
        session.setPerson(sender);
        session.setStage(StageName.FIRST_MEETING);
        session.setLanguage(Language.EN);
        return session;
    }

    private InlineKeyboardMarkup makeInlineKeyboard(String text) {
        List<List<InlineKeyboardButton>> keyboard = new ArrayList<>();
        if (text != null && text.length() > 0) {
            List<InlineKeyboardButton> line;
            for (String rowString : text.split("%row%")) {
                if (rowString.length() > 0) {
                    line = new ArrayList<>();
                    for (String btnString : rowString.split("%btn%")) {
                        if (btnString.length() > 0) {
                            String data[] = btnString.split("%data%");
                            final InlineKeyboardButton ikb = new InlineKeyboardButton(data[0]);
                            ikb.setCallbackData(data[1]);
                            line.add(ikb);
                        }
                    }
                    keyboard.add(line);
                }
            }
        }
        final InlineKeyboardMarkup ikm = new InlineKeyboardMarkup();
        ikm.setKeyboard(keyboard);
        return ikm;
    }

    private ReplyKeyboardMarkup makeReplyKeyboard(String text){
        List<KeyboardRow> keyboard = new ArrayList<>();
        if (text.length() > 0) {
            KeyboardRow line;
            for (String rowString : text.split("%row%")) {
                if (rowString.length() > 0) {
                    line = new KeyboardRow();
                    for (String btnString : rowString.split("%btn%")) {
                        if (btnString.length() > 0) {
                            line.add(btnString);
                        }
                    }
                    keyboard.add(line);
                }
            }
        }
        final ReplyKeyboardMarkup rkm = new ReplyKeyboardMarkup();
        rkm.setKeyboard(keyboard);
        rkm.setResizeKeyboard(true);
        return rkm;
    }
}
