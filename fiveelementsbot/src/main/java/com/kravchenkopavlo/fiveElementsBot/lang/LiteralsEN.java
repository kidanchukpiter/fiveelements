package com.kravchenkopavlo.fiveElementsBot.lang;

import java.util.List;

public class LiteralsEN extends Literals {

    public LiteralsEN() {
        super();
        final String questions = "You are rightly considered an intelligent person.\tAir\t1,33\n" +
                "You know how to 'tune in' to your conversation partner.\tWater\t0,86\n" +
                "You are capable of resolving conflicts between others.\tWater\t0,86\n" +
                "You enjoy being creative, making something new brings you great pleasure.\tFire\t1,50\n" +
                "You very rarely forget something important.\tEarth\t0,86\n" +
                "You quickly 'grasp' new ideas.\tAir\t1,50\n" +
                "You adapt quickly in new teams.\tWater\t0,86\n" +
                "You keep up with news from the scientific world.\tAir\t0,75\n" +
                "You feel that something is missing without nature.\tSpace\t0,94\n" +
                "You rarely show your true feelings.\tEarth\t0,86\n" +
                "You are a 'man of action'. You prefer acting over spending time on thorough contemplation.\tFire\t1,33\n" +
                "You easily find common ground with people.\tWater\t1,25\n" +
                "You often have dreams in which you are flying.\tSpace\t1,50\n" +
                "You are known as a 'forgiving' person.\tWater\t0,86\n" +
                "You tend to think quickly rather than thoroughly.\tAir\t0,75\n" +
                "You sometimes feel like someone is near you, even when you're alone.\tSpace\t0,94\n" +
                "You believe that diversity is better than uniformity.\tSpace\t0,94\n" +
                "You are interested in news about movies and literature.\tAir\t0,75\n" +
                "You often find unexpected solutions and experience moments of insight.\tSpace\t0,94\n" +
                "You rarely forget something important.\tEarth\t0,86\n" +
                "The idea of spending the night in the mountains excites you.\tSpace\t0,94\n" +
                "You believe that every being, every person has the right to exist.\tSpace\t0,94\n" +
                "If you start something, you usually see it through to the end.\tFire\t1,33\n" +
                "You often find yourself being rushed by others.\tEarth\t0,86\n" +
                "You need a lot of information to make a decision.\tEarth\t0,86\n" +
                "People appreciate your sense of humor.\tFire\t0,75\n" +
                "You are seen as the 'ringleader', the initiator of actions.\tFire\t0,75\n" +
                "You have a reputation as an idea generator.\tAir\t1,33\n" +
                "You enjoy work that requires perseverance, meticulousness, and thoroughness.\tEarth\t1,33\n" +
                "You confidently plan both your present and your future.\tAir\t0,75\n" +
                "You feel that something is missing without nature.\tSpace\t0,94\n" +
                "You don’t find it hard to put up with inconveniences.\tWater\t0,86\n" +
                "You have many friends and acquaintances.\tWater\t0,86\n" +
                "You are a cheerful person.\tFire\t1,33\n" +
                "You have well-developed empathy, you feel other people.\tWater\t1,25\n" +
                "The phrase 'flared up like gunpowder' suits you.\tFire\t0,75\n" +
                "You prefer being outdoors, in the open air, rather than in a comfortable room.\tSpace\t0,94\n" +
                "You often think about how things can be done better.\tAir\t0,75\n" +
                "Your decision-making process is not quick, as it requires care and thought.\tEarth\t1,34\n" +
                "Fast learning is one of your strong suits.\tAir\t1,33\n" +
                "You are a curious person.\tAir\t0,75\n" +
                "Your beliefs are stable and consistent.\tEarth\t1,33\n" +
                "You usually dream without vivid imagery.\tEarth\t0,86\n" +
                "You accept yourself as you are, without ignoring your flaws but also without exaggerating them.\tSpace\t0,94\n" +
                "You follow the phrase 'quick to get going'.\tFire\t0,75\n" +
                "You interact with others with genuine joy.\tWater\t1,50\n" +
                "You choose the familiar over the potentially more profitable option.\tEarth\t0,86\n" +
                "You start conversations first.\tFire\t0,75\n" +
                "You keep a close eye on what's happening in science.\tAir\t0,75\n" +
                "You often prefer being in a field or meadow rather than in a forest.\tSpace\t0,94\n" +
                "A good atmosphere in your team is very important to you.\tWater\t0,86\n" +
                "You resolve conflicts between others.\tWater\t0,86\n" +
                "Intuitive decisions often lead you to success.\tFire\t0,75";

        for (String line:questions.split("\n")) {
            final String[] data = line.split("\t");
            texts.add(data[0]);
            element.add(data[1]);
            weight.add(Double.parseDouble(data[2].replace(",",".")));
        }
        answers.addAll(List.of("Absolutely disagree","Rather disagree","Rather agree","Fully agree"));
    }

    @Override
    public String getStartText() {
        return "Tibetan medicine says that a person consists of five basic elements: " +
                "space, wind, water, fire, earth.\n" +
                "If they are in balance, we are joyful, healthy, and think clearly.\n" +
                "This bot will ask you 50 questions for diagnosis. " +
                "This way, you can determine which of the 5 elements are underdeveloped " +
                "and which are excessively expressed.\n" +
                "Select language, or press " + getGoAhead() + " to continue in English";
    }

    @Override
    public String getRoadMapMsgText() {
        return "The test will proceed as follows:\n" +
                "Various statements will be displayed on the screen one by one, with buttons for responses below them. " +
                "You need to indicate how much you agree with the given statement by clicking the corresponding button.";
    }

    @Override
    public String getRoadMapBtnText() {
        return "Start Testing";
    }

    @Override
    public String getNextQuestionTextFormat() {
        return "Question %s of 50:\nHow much do you agree with the statement:\n\n<b>%s</b>";
    }

    @Override
    public String getResultsChart() {
        return "Results Chart";
    }

    @Override
    public String getAverage() {
        return "Average";
    }

    @Override
    public String getLowExpressionOfAllElements() {
        return "Low expression of all elements.\n";
    }

    @Override
    public String getHighExpressionOfAllElements() {
        return "High expression of all elements.\n";
    }

    @Override
    public String getNormalExpressionOfAllElements() {
        return "Normal expression of elements.\n";
    }

    @Override
    public String getClearlyExcessiveFormat() {
        return "Clearly excessive <b>%s</b> element\n";
    }

    @Override
    public String getPossiblyExcessiveFormat() {
        return "Possibly excessive <b>%s</b> element\n";
    }

    @Override
    public String getClearlyInsufficientFormat() {
        return "Clearly insufficient <b>%s</b> element\n";
    }

    @Override
    public String getPossiblyInsufficientFormat() {
        return "Possibly insufficient <b>%s</b> element\n";
    }

    @Override
    public String getRestartMessage() {
        return "\nClick /start to reset results and restart the test.";
    }

    @Override
    public String getGoAhead() {
        return "GO AHEAD";
    }
}
