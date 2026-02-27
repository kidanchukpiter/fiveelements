package com.kravchenkopavlo.fiveElementsBot.lang;

public enum Language {
    EN(new LiteralsEN()),
    UA(new LiteralsUA()),
    RU(new LiteralsRU()),
    FR(new LiteralsFR()),
    NL(new LiteralsNL()),
    IT(new LiteralsIT()),
    DE(new LiteralsDE());

    private final Literals literals;

    Language(Literals literals) {
        this.literals = literals;
    }

    public Literals getLiterals() {
        return literals;
    }
}
