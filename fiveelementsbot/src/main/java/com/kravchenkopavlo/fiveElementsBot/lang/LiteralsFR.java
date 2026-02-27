package com.kravchenkopavlo.fiveElementsBot.lang;

import java.util.List;

public class LiteralsFR extends Literals {

    public LiteralsFR() {
        super();
        final String questions =
                "Vous préférez être à l’air libre, sous le ciel ouvert, plutôt que dans une pièce confortable.\tEspace\t0,94\n" +
                "Il vous arrive de sentir que quelqu’un est à vos côtés alors que vous êtes seul.\tEspace\t0,94\n" +
                "Vous sentez qu’il vous manque quelque chose sans la nature.\tEspace\t0,94\n" +
                "Vous trouvez souvent des solutions inattendues, vous avez des « illuminations ».\tEspace\t0,94\n" +
                "L’idée de passer la nuit dans les montagnes vous enthousiasme.\tEspace\t0,94\n" +
                "Vous êtes convaincu que tout être, toute personne a droit à l’existence.\tEspace\t0,94\n" +
                "Vous pensez que la diversité est meilleure que l’uniformité.\tEspace\t0,94\n" +
                "Vous rêvez souvent que vous volez.\tEspace\t1,50\n" +
                "Vous vous acceptez « tel que vous êtes », sans ignorer vos défauts mais sans les exagérer.\tEspace\t0,94\n" +
                "Dans la nature, vous préférez être dans un champ ou une prairie plutôt que dans une forêt.\tEspace\t0,94\n" +
                "Vous êtes une « personne d’action ». Vous préférez agir plutôt que de perdre du temps à réfléchir longuement.\tFeu\t1,33\n" +
                "Les décisions prises intuitivement, par inspiration, vous mènent souvent au succès.\tFeu\t0,75\n" +
                "Les autres apprécient votre sens de l’humour.\tFeu\t0,75\n" +
                "On vous considère comme un « moteur », un initiateur d’actions.\tFeu\t0,75\n" +
                "Votre style de communication est de commencer la conversation en premier.\tFeu\t0,75\n" +
                "On peut dire de vous que vous êtes « facile à entraîner ».\tFeu\t0,75\n" +
                "Vous aimez la créativité, créer quelque chose de nouveau vous apporte beaucoup de plaisir.\tFeu\t1,50\n" +
                "Si vous commencez quelque chose, en règle générale, vous allez jusqu’au bout.\tFeu\t1,33\n" +
                "Vous êtes une personne joyeuse.\tFeu\t1,33\n" +
                "On dit de vous que vous « vous enflammez comme de la poudre ».\tFeu\t0,75\n" +
                "Vous aimez le travail qui demande de la persévérance, de la minutie, de l’exactitude.\tTerre\t1,33\n" +
                "Vous avez besoin de beaucoup d’informations pour prendre une décision.\tTerre\t0,86\n" +
                "Votre processus de prise de décision n’est pas rapide, car il exige de la rigueur et de la réflexion.\tTerre\t1,34\n" +
                "Vous montrez rarement vos véritables sentiments.\tTerre\t0,86\n" +
                "Entre une option familière et une option potentiellement plus avantageuse — vous choisissez la familière.\tTerre\t0,86\n" +
                "Vous vous heurtez souvent au fait que les autres vous pressent.\tTerre\t0,86\n" +
                "Vos rêves sont en général sans images oniriques.\tTerre\t0,86\n" +
                "Vous oubliez très rarement quelque chose d’important.\tTerre\t0,86\n" +
                "Vos convictions sont stables.\tTerre\t1,33\n" +
                "Il est difficile de vous faire perdre votre équilibre intérieur.\tTerre\t0,86\n" +
                "Vous avez souvent des pensées sur la manière dont on peut améliorer quelque chose.\tAir\t0,75\n" +
                "Vous suivez les nouvelles du monde scientifique.\tAir\t0,75\n" +
                "Vous vous intéressez aux nouvelles du cinéma, de la littérature.\tAir\t0,75\n" +
                "Il est plus caractéristique pour vous de réfléchir rapidement que de manière approfondie.\tAir\t0,75\n" +
                "Vous « saisissez » rapidement.\tAir\t1,50\n" +
                "Vous êtes une personne curieuse.\tAir\t0,75\n" +
                "Vous avez la réputation d’être un inventeur, un générateur d’idées.\tAir\t1,33\n" +
                "L’apprentissage rapide est votre point fort.\tAir\t1,33\n" +
                "On vous considère, à juste titre, comme une personne intelligente.\tAir\t1,33\n" +
                "Vous planifiez avec assurance aussi bien votre présent que votre avenir.\tAir\t0,75\n" +
                "On vous appelle une personne « qui ne garde pas rancune ».\tEau\t0,86\n" +
                "Pour vous, une bonne atmosphère dans votre collectif est très importante.\tEau\t0,86\n" +
                "Interagir avec d’autres personnes vous apporte presque toujours un plaisir sincère.\tEau\t1,50\n" +
                "Vous vous adaptez rapidement dans de nouveaux collectifs.\tEau\t0,86\n" +
                "Vous trouvez facilement une approche avec les gens.\tEau\t1,25\n" +
                "Vous êtes capable de régler un conflit entre d’autres personnes.\tEau\t0,86\n" +
                "Il ne vous est pas difficile de vous accommoder des désagréments.\tEau\t0,86\n" +
                "Vous avez beaucoup d’amis et de connaissances.\tEau\t0,86\n" +
                "Vous savez vous « adapter » à votre interlocuteur.\tEau\t0,86\n" +
                "Vous avez une grande empathie, vous ressentez les autres personnes.\tEau\t1,25";

        for (String line : questions.split("\n")) {
            final String[] data = line.split("\t");
            texts.add(data[0]);
            element.add(data[1]);
            weight.add(Double.parseDouble(data[2].replace(",", ".")));
        }
        answers.addAll(List.of("Tout à fait en désaccord", "Plutôt en désaccord", "Plutôt d’accord", "Tout à fait d’accord"));
    }

    @Override
    public String getStartText() {
        return "La médecine tibétaine dit que l’être humain est composé de cinq éléments de base : " +
                "l’espace, l’air, l’eau, le feu, la terre. \n" +
                "S’ils sont en équilibre, nous sommes joyeux, en bonne santé et pensons clairement.\n" +
                "Ce bot vous posera 50 questions pour un diagnostic. " +
                "Ainsi, vous pourrez déterminer quels éléments parmi les 5 sont insuffisamment exprimés chez vous " +
                "et lesquels, au contraire, sont trop prononcés. \n" +
                "Choisissez la langue qui vous convient, ou appuyez sur " + getGoAhead() + " pour continuer en français.";
    }

    @Override
    public String getRoadMapMsgText() {
        return "Le test se déroulera comme suit :\n" +
                "Différentes affirmations apparaîtront à l’écran l’une après l’autre, avec des boutons de réponse en dessous. " +
                "Vous devrez indiquer dans quelle mesure vous êtes d’accord avec l’affirmation en appuyant sur " +
                "le bouton correspondant.";
    }

    @Override
    public String getRoadMapBtnText() {
        return "Commencer le test";
    }

    @Override
    public String getNextQuestionTextFormat() {
        return "Question %s sur 50 :\nDans quelle mesure êtes-vous d’accord avec l’affirmation :\n\n<b>%s</b>";
    }

    @Override
    public String getResultsChart() {
        return "Diagramme des résultats";
    }

    @Override
    public String getAverage() {
        return "En moyenne";
    }

    @Override
    public String getLowExpressionOfAllElements() {
        return "Faible expression de tous les éléments.\n";
    }

    @Override
    public String getHighExpressionOfAllElements() {
        return "Forte expression de tous les éléments.\n";
    }

    @Override
    public String getNormalExpressionOfAllElements() {
        return "Expression des éléments dans la norme.\n";
    }

    @Override
    public String getClearlyExcessiveFormat() {
        return "Excès clairement exprimé de l’élément <b>%s</b>\n";
    }

    @Override
    public String getPossiblyExcessiveFormat() {
        return "Excès probable de l’élément <b>%s</b>\n";
    }

    @Override
    public String getClearlyInsufficientFormat() {
        return "Carence clairement exprimée de l’élément <b>%s</b>\n";
    }

    @Override
    public String getPossiblyInsufficientFormat() {
        return "Carence probable de l’élément <b>%s</b>\n";
    }

    @Override
    public String getRestartMessage() {
        return "\nAppuyez sur /start pour réinitialiser les résultats et recommencer le test.";
    }

    @Override
    public String getGoAhead() {
        return "En avant";
    }
}
