package com.kravchenkopavlo.fiveElementsBot.entity;

import com.kravchenkopavlo.fiveElementsBot.bot.StageName;
import com.kravchenkopavlo.fiveElementsBot.lang.Language;

public class Session {

    public Integer id;

    public Person person;

    public StageName stage;

    public boolean enableButtonsHide = false;

    public String answers;

    public Language language;

    public StageName getStage() {
        return stage;
    }

    public Person getPerson() {
        return person;
    }

    public void setPerson(Person person) {
        this.person = person;
    }

    public void setStage(StageName stage) {
        this.stage = stage;
    }

    public boolean isEnableButtonsHide() {
        return enableButtonsHide;
    }

    public void setEnableButtonsHide(boolean enableButtonsHide) {
        this.enableButtonsHide = enableButtonsHide;
    }

    public String getAnswers() {
        return answers;
    }

    public void setAnswers(String answers) {
        this.answers = answers;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Language getLanguage() {
        return language;
    }

    public void setLanguage(Language language) {
        this.language = language;
    }

    @Override
    public String toString() {
        return "Session{" +
                "id=" + id +
                ", person=" + person +
                ", stage=" + stage +
                ", enableButtonsHide=" + enableButtonsHide +
                ", answers='" + answers + '\'' +
                ", language=" + language +
                '}';
    }
}
