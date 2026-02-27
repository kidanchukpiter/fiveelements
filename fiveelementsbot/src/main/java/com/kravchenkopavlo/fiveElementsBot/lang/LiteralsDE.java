package com.kravchenkopavlo.fiveElementsBot.lang;

import java.util.List;

public class LiteralsDE extends Literals {

    public LiteralsDE() {
        super();
        final String questions =
                "Sie bevorzugen es, sich an der frischen Luft, unter freiem Himmel, aufzuhalten, statt in einem komfortablen Raum.\tRaum\t0,94\n" +
                "Sie haben manchmal das Gefühl, dass sich jemand in Ihrer Nähe befindet, wenn Sie allein sind.\tRaum\t0,94\n" +
                "Sie fühlen, dass Ihnen ohne die Natur etwas fehlt.\tRaum\t0,94\n" +
                "Sie finden oft unerwartete Lösungen, Sie haben «Eingebungen».\tRaum\t0,94\n" +
                "Die Vorstellung, die Nacht in den Bergen zu verbringen, begeistert Sie.\tRaum\t0,94\n" +
                "Sie sind überzeugt, dass jedes Wesen, jeder Mensch das Recht auf Existenz hat.\tRaum\t0,94\n" +
                "Sie sind der Meinung, dass Vielfalt besser ist als Eintönigkeit.\tRaum\t0,94\n" +
                "Sie träumen oft davon, dass Sie fliegen.\tRaum\t1,50\n" +
                "Sie akzeptieren sich «so wie Sie sind», ohne Ihre Schwächen zu ignorieren, aber auch ohne sie zu übertreiben.\tRaum\t0,94\n" +
                "In der Natur ziehen Sie es vor, sich auf einem Feld oder einer Wiese aufzuhalten, anstatt im Wald.\tRaum\t0,94\n" +
                "Sie sind ein «Macher». Sie ziehen es vor zu handeln, anstatt viel Zeit mit gründlichem Nachdenken zu verbringen.\tFeuer\t1,33\n" +
                "Entscheidungen, die Sie intuitiv, aus dem Bauch heraus treffen, führen oft zu Erfolg.\tFeuer\t0,75\n" +
                "Andere schätzen Ihren Sinn für Humor.\tFeuer\t0,75\n" +
                "Man hält Sie für einen «Anführer», einen Initiator von Handlungen.\tFeuer\t0,75\n" +
                "Ihr Kommunikationsstil ist es, das Gespräch als Erster zu beginnen.\tFeuer\t0,75\n" +
                "Auf Sie passt der Ausdruck «leicht auf den Beinen».\tFeuer\t0,75\n" +
                "Sie lieben es, kreativ zu sein, etwas Neues zu erschaffen, das Ihnen große Freude bereitet.\tFeuer\t1,50\n" +
                "Wenn Sie etwas anfangen, bringen Sie es in der Regel zu Ende.\tFeuer\t1,33\n" +
                "Sie sind ein lebensfroher Mensch.\tFeuer\t1,33\n" +
                "Auf Sie trifft der Ausdruck «entzündet sich wie Pulver» zu.\tFeuer\t0,75\n" +
                "Sie mögen Arbeit, die Ausdauer, Fleiß und Genauigkeit erfordert.\tErde\t1,33\n" +
                "Sie benötigen viele Informationen, um eine Entscheidung zu treffen.\tErde\t0,86\n" +
                "Ihr Entscheidungsprozess ist nicht schnell, da er Sorgfalt und Überlegung erfordert.\tErde\t1,34\n" +
                "Sie zeigen selten Ihre wahren Gefühle.\tErde\t0,86\n" +
                "Wenn Sie zwischen einer gewohnten und einer potenziell vorteilhafteren Option wählen, entscheiden Sie sich für die gewohnte.\tErde\t0,86\n" +
                "Sie erleben oft, dass andere Sie drängen.\tErde\t0,86\n" +
                "Ihre Träume sind in der Regel ohne Traumbilder.\tErde\t0,86\n" +
                "Sie vergessen sehr selten etwas Wichtiges.\tErde\t0,86\n" +
                "Ihre Überzeugungen sind beständig.\tErde\t1,33\n" +
                "Es ist nicht leicht, Sie aus dem seelischen Gleichgewicht zu bringen.\tErde\t0,86\n" +
                "Sie haben oft Gedanken darüber, wie man etwas besser machen könnte.\tLuft\t0,75\n" +
                "Sie verfolgen die Nachrichten aus der Wissenschaft.\tLuft\t0,75\n" +
                "Sie interessieren sich für Nachrichten aus Film und Literatur.\tLuft\t0,75\n" +
                "Es ist für Sie typischer, schnell statt gründlich zu überlegen.\tLuft\t0,75\n" +
                "Sie «begreifen» schnell.\tLuft\t1,50\n" +
                "Sie sind eine neugierige Person.\tLuft\t0,75\n" +
                "Sie haben den Ruf, ein Erfinder, ein Ideengeber zu sein.\tLuft\t1,33\n" +
                "Schnelles Lernen ist Ihre Stärke.\tLuft\t1,33\n" +
                "Man hält Sie zu Recht für eine intelligente Person.\tLuft\t1,33\n" +
                "Sie planen sowohl Ihre Gegenwart als auch Ihre Zukunft selbstbewusst.\tLuft\t0,75\n" +
                "Man nennt Sie eine «leicht versöhnliche» Person.\tWasser\t0,86\n" +
                "Für Sie ist eine gute Atmosphäre in Ihrem Team sehr wichtig.\tWasser\t0,86\n" +
                "Der Umgang mit anderen Menschen bereitet Ihnen fast immer aufrichtige Freude.\tWasser\t1,50\n" +
                "Sie passen sich schnell in neuen Gruppen an.\tWasser\t0,86\n" +
                "Sie finden leicht Zugang zu Menschen.\tWasser\t1,25\n" +
                "Sie sind fähig, einen Konflikt zwischen anderen Menschen zu schlichten.\tWasser\t0,86\n" +
                "Es fällt Ihnen nicht schwer, Unannehmlichkeiten zu ertragen.\tWasser\t0,86\n" +
                "Sie haben viele Freunde und Bekannte.\tWasser\t0,86\n" +
                "Sie wissen, wie man sich dem Gesprächspartner «anpasst».\tWasser\t0,86\n" +
                "Sie verfügen über ein stark entwickeltes Einfühlungsvermögen, Sie spüren andere Menschen.\tWasser\t1,25";

        for (String line : questions.split("\n")) {
            final String[] data = line.split("\t");
            texts.add(data[0]);
            element.add(data[1]);
            weight.add(Double.parseDouble(data[2].replace(",", ".")));
        }
        answers.addAll(List.of("Völlig nicht einverstanden", "Eher nicht einverstanden", "Eher einverstanden", "Völlig einverstanden"));
    }

    @Override
    public String getStartText() {
        return "Die tibetische Medizin sagt, dass der Mensch aus fünf grundlegenden Elementen besteht: " +
                "Raum, Luft, Wasser, Feuer, Erde. \n" +
                "Wenn sie im Gleichgewicht sind, sind wir fröhlich, gesund und denken klar.\n" +
                "Dieser Bot wird Ihnen 50 Fragen zur Diagnose stellen. " +
                "So können Sie feststellen, welche der 5 Elemente bei Ihnen nicht ausreichend ausgeprägt sind " +
                "und welche im Gegenteil übermäßig ausgeprägt sind. \n" +
                "Wählen Sie die für Sie passende Sprache oder drücken Sie " + getGoAhead() + ", um auf Deutsch fortzufahren.";
    }

    @Override
    public String getRoadMapMsgText() {
        return "Der Test wird wie folgt ablaufen:\n" +
                "Auf dem Bildschirm erscheinen nacheinander verschiedene Aussagen, darunter werden Schaltflächen mit Antworten angezeigt. " +
                "Sie müssen angeben, inwieweit Sie der Aussage zustimmen, indem Sie auf die entsprechende Schaltfläche drücken.";
    }

    @Override
    public String getRoadMapBtnText() {
        return "Test starten";
    }

    @Override
    public String getNextQuestionTextFormat() {
        return "Frage %s von 50:\nInwieweit stimmen Sie der Aussage zu:\n\n<b>%s</b>";
    }

    @Override
    public String getResultsChart() {
        return "Ergebnisdiagramm";
    }

    @Override
    public String getAverage() {
        return "Im Durchschnitt";
    }

    @Override
    public String getLowExpressionOfAllElements() {
        return "Niedrige Ausprägung aller Elemente.\n";
    }

    @Override
    public String getHighExpressionOfAllElements() {
        return "Hohe Ausprägung aller Elemente.\n";
    }

    @Override
    public String getNormalExpressionOfAllElements() {
        return "Die Ausprägung der Elemente ist im normalen Bereich.\n";
    }

    @Override
    public String getClearlyExcessiveFormat() {
        return "Deutlich ausgeprägter Überschuss des Elements <b>%s</b>\n";
    }

    @Override
    public String getPossiblyExcessiveFormat() {
        return "Wahrscheinlicher Überschuss des Elements <b>%s</b>\n";
    }

    @Override
    public String getClearlyInsufficientFormat() {
        return "Deutlich ausgeprägter Mangel des Elements <b>%s</b>\n";
    }

    @Override
    public String getPossiblyInsufficientFormat() {
        return "Wahrscheinlicher Mangel des Elements <b>%s</b>\n";
    }

    @Override
    public String getRestartMessage() {
        return "\nDrücken Sie /start, um die Ergebnisse zurückzusetzen und den Test neu zu beginnen.";
    }

    @Override
    public String getGoAhead() {
        return "Weiter";
    }
}
