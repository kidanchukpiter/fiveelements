package com.kravchenkopavlo.fiveElementsBot.entity;

public class Person {

    public Integer id;

    public Long telegramId;

    public String telegramUserName;

    public String telegramFirstName;

    public String telegramLastName;

    public String getName() {
        if (this.telegramUserName != null) return "@"+this.telegramUserName;
        StringBuilder sb = new StringBuilder();
        if (this.telegramFirstName != null) sb.append(this.telegramFirstName+" ");
        if (this.telegramLastName != null) sb.append(this.telegramLastName+" ");
        if (sb.length() == 0) sb.append("User?id="+this.telegramId);
        return sb.toString();
    }

    public Long getTelegramId() {
        return telegramId;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public void setTelegramId(Long telegramId) {
        this.telegramId = telegramId;
    }

    public String getTelegramUserName() {
        return telegramUserName;
    }

    public void setTelegramUserName(String telegramUserName) {
        this.telegramUserName = telegramUserName;
    }

    public String getTelegramFirstName() {
        return telegramFirstName;
    }

    public void setTelegramFirstName(String telegramFirstName) {
        this.telegramFirstName = telegramFirstName;
    }

    public String getTelegramLastName() {
        return telegramLastName;
    }

    public void setTelegramLastName(String telegramLastName) {
        this.telegramLastName = telegramLastName;
    }

    @Override
    public String toString() {
        return "Person{" +
                "id=" + id +
                ", telegramId=" + telegramId +
                ", telegramUserName='" + telegramUserName + '\'' +
                ", telegramFirstName='" + telegramFirstName + '\'' +
                ", telegramLastName='" + telegramLastName + '\'' +
                '}';
    }
}
