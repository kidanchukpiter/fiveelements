package com.kravchenkopavlo.fiveElementsBot.bot;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.telegram.telegrambots.meta.TelegramBotsApi;
import org.telegram.telegrambots.meta.exceptions.TelegramApiException;
import org.telegram.telegrambots.updatesreceivers.DefaultBotSession;

@Configuration
public class Config {

    private final String token;
    private final String username;

    public Config(@Value("${bot.token}") String token,
                  @Value("${bot.username}") String username) {
        this.token = token;
        this.username = username;
    }

    @Bean
    public Bot bot() throws TelegramApiException {
        final Bot bot = new Bot(token, username);
        TelegramBotsApi botsApi = new TelegramBotsApi(DefaultBotSession.class);
        botsApi.registerBot(bot);
        return bot;
    }

}
