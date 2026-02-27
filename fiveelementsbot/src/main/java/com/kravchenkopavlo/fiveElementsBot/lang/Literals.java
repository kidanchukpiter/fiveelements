package com.kravchenkopavlo.fiveElementsBot.lang;

import java.util.ArrayList;
import java.util.List;

public abstract class Literals {

    protected final List<String> texts;
    protected final List<String> element;
    protected final List<Double> weight;
    protected final List<String> answers;

    public Literals() {
        texts = new ArrayList<>();
        element = new ArrayList<>();
        weight = new ArrayList<>();
        answers = new ArrayList<>();
    }

    public abstract String getStartText();

    public abstract String getRoadMapMsgText();

    public abstract String getRoadMapBtnText();

    public abstract String getNextQuestionTextFormat();

    public List<String> getAnswers() {
        return answers;
    }

    public String getQuestion(int index) {
        return texts.get(index);
    }

    public Double getWeight(int index) {
        return weight.get(index);
    }

    public String getElement(int index) {
        return element.get(index);
    }

    public abstract String getResultsChart();

    public abstract String getAverage();

    public abstract String getLowExpressionOfAllElements();

    public abstract String getHighExpressionOfAllElements();

    public abstract String getNormalExpressionOfAllElements();

    public abstract String getClearlyExcessiveFormat();

    public abstract String getPossiblyExcessiveFormat();

    public abstract String getClearlyInsufficientFormat();

    public abstract String getPossiblyInsufficientFormat();

    public abstract String getRestartMessage();

    public abstract String getGoAhead();
}
