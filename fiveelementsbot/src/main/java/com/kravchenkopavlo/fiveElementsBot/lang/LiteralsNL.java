package com.kravchenkopavlo.fiveElementsBot.lang;

import java.util.List;

public class LiteralsNL extends Literals {

    public LiteralsNL() {
        super();
        final String questions =
                "U verblijft liever in de frisse lucht, onder de open hemel, dan in een comfortabele ruimte.\tRuimte\t0,94\n" +
                "U heeft soms het gevoel dat er iemand naast u is, terwijl u alleen bent.\tRuimte\t0,94\n" +
                "U voelt dat er iets ontbreekt in uw leven zonder de natuur.\tRuimte\t0,94\n" +
                "U vindt vaak onverwachte oplossingen, u krijgt inspiratie of ‘inzichten’.\tRuimte\t0,94\n" +
                "Het idee om ’s nachts in de bergen te blijven, vervult u met enthousiasme.\tRuimte\t0,94\n" +
                "U bent ervan overtuigd dat elk wezen, elke persoon recht heeft op bestaan.\tRuimte\t0,94\n" +
                "U vindt dat verscheidenheid beter is dan eentonigheid.\tRuimte\t0,94\n" +
                "U droomt vaak dat u vliegt.\tRuimte\t1,50\n" +
                "U accepteert uzelf «zoals u bent», zonder uw tekortkomingen te negeren maar ook zonder ze te overdrijven.\tRuimte\t0,94\n" +
                "In de natuur geeft u eerder de voorkeur aan een veld of weide dan aan een bos.\tRuimte\t0,94\n" +
                "U bent een «doener». U geeft er de voorkeur aan om te handelen in plaats van veel tijd te besteden aan nadenken.\tVuur\t1,33\n" +
                "Beslissingen die intuïtief, op gevoel, worden genomen leiden u vaak tot succes.\tVuur\t0,75\n" +
                "Anderen waarderen uw gevoel voor humor.\tVuur\t0,75\n" +
                "Men beschouwt u als een «gangmaker», een initiatiefnemer.\tVuur\t0,75\n" +
                "Uw communicatiestijl is om het gesprek als eerste te beginnen.\tVuur\t0,75\n" +
                "Op u is de uitdrukking «gemakkelijk in beweging te brengen» van toepassing.\tVuur\t0,75\n" +
                "U houdt van creativiteit, iets nieuws creëren geeft u veel plezier.\tVuur\t1,50\n" +
                "Als u ergens aan begint, maakt u het meestal af.\tVuur\t1,33\n" +
                "U bent een levenslustig persoon.\tVuur\t1,33\n" +
                "Op u is de uitdrukking «ontvlamt als buskruit» van toepassing.\tVuur\t0,75\n" +
                "U houdt van werk dat doorzettingsvermogen, nauwkeurigheid en grondigheid vereist.\tAarde\t1,33\n" +
                "U heeft veel informatie nodig om een beslissing te nemen.\tAarde\t0,86\n" +
                "Uw besluitvormingsproces is niet snel, omdat het zorgvuldigheid en overweging vereist.\tAarde\t1,34\n" +
                "U laat zelden uw ware gevoelens zien.\tAarde\t0,86\n" +
                "Kiezen tussen het vertrouwde en een potentieel voordeliger optie — u kiest voor het vertrouwde.\tAarde\t0,86\n" +
                "U merkt vaak dat anderen u opjagen.\tAarde\t0,86\n" +
                "Uw dromen zijn meestal zonder beelden.\tAarde\t0,86\n" +
                "U vergeet zelden iets belangrijks.\tAarde\t0,86\n" +
                "Uw overtuigingen worden gekenmerkt door standvastigheid.\tAarde\t1,33\n" +
                "Het is niet gemakkelijk om u uit uw innerlijk evenwicht te brengen.\tAarde\t0,86\n" +
                "U heeft vaak gedachten over hoe iets beter gedaan kan worden.\tLucht\t0,75\n" +
                "U volgt het nieuws uit de wetenschappelijke wereld.\tLucht\t0,75\n" +
                "U bent geïnteresseerd in nieuws over film en literatuur.\tLucht\t0,75\n" +
                "Voor u is het kenmerkend om eerder snel dan grondig te denken.\tLucht\t0,75\n" +
                "U «pikt dingen snel op».\tLucht\t1,50\n" +
                "U bent een nieuwsgierig persoon.\tLucht\t0,75\n" +
                "U staat bekend als een bedenker, een ideeën­generator.\tLucht\t1,33\n" +
                "Snel leren is uw sterke kant.\tLucht\t1,33\n" +
                "Men beschouwt u terecht als een intelligent persoon.\tLucht\t1,33\n" +
                "U plant zelfverzekerd zowel uw heden als uw toekomst.\tLucht\t0,75\n" +
                "Men noemt u een «vergevingsgezind» persoon.\tWater\t0,86\n" +
                "Voor u is een goede sfeer in uw team heel belangrijk.\tWater\t0,86\n" +
                "Het omgaan met andere mensen bezorgt u bijna altijd oprechte vreugde.\tWater\t1,50\n" +
                "U past zich snel aan in nieuwe groepen.\tWater\t0,86\n" +
                "U vindt gemakkelijk een aanpak voor mensen.\tWater\t1,25\n" +
                "U bent in staat een conflict tussen andere mensen op te lossen.\tWater\t0,86\n" +
                "Het is voor u niet moeilijk zich neer te leggen bij ongemakken.\tWater\t0,86\n" +
                "U heeft veel vrienden en kennissen.\tWater\t0,86\n" +
                "U weet zich goed «aan te passen» aan uw gesprekspartner.\tWater\t0,86\n" +
                "U heeft een sterk ontwikkeld empathisch vermogen, u voelt andere mensen aan.\tWater\t1,25";

        for (String line : questions.split("\n")) {
            final String[] data = line.split("\t");
            texts.add(data[0]);
            element.add(data[1]);
            weight.add(Double.parseDouble(data[2].replace(",", ".")));
        }
        answers.addAll(List.of("Helemaal niet mee eens", "Eerder niet mee eens", "Eerder mee eens", "Helemaal mee eens"));
    }

    @Override
    public String getStartText() {
        return "De Tibetaanse geneeskunde zegt dat de mens bestaat uit vijf basiselementen: " +
                "ruimte, lucht, water, vuur, aarde. \n" +
                "Als ze in balans zijn, voelen we ons gelukkig, gezond en denken we helder.\n" +
                "Deze bot zal u 50 vragen stellen voor een diagnose. " +
                "Zo kunt u bepalen welke van de 5 elementen bij u onvoldoende tot uiting komen " +
                "en welke daarentegen te sterk aanwezig zijn. \n" +
                "Kies de taal die voor u het handigst is, of druk op " + getGoAhead() + " om verder te gaan in het Nederlands.";
    }

    @Override
    public String getRoadMapMsgText() {
        return "De test zal als volgt verlopen:\n" +
                "Verschillende stellingen verschijnen één voor één op het scherm, met daaronder knoppen met antwoorden. " +
                "U moet aangeven in hoeverre u het eens bent met de stelling door op de overeenkomstige knop te drukken.";
    }

    @Override
    public String getRoadMapBtnText() {
        return "Test starten";
    }

    @Override
    public String getNextQuestionTextFormat() {
        return "Vraag %s van 50:\nIn welke mate bent u het eens met de stelling:\n\n<b>%s</b>";
    }

    @Override
    public String getResultsChart() {
        return "Resultaatdiagram";
    }

    @Override
    public String getAverage() {
        return "Gemiddeld";
    }

    @Override
    public String getLowExpressionOfAllElements() {
        return "Lage uitdrukking van alle elementen.\n";
    }

    @Override
    public String getHighExpressionOfAllElements() {
        return "Hoge uitdrukking van alle elementen.\n";
    }

    @Override
    public String getNormalExpressionOfAllElements() {
        return "De uitdrukking van de elementen is normaal.\n";
    }

    @Override
    public String getClearlyExcessiveFormat() {
        return "Duidelijk overschot van het element <b>%s</b>\n";
    }

    @Override
    public String getPossiblyExcessiveFormat() {
        return "Waarschijnlijk overschot van het element <b>%s</b>\n";
    }

    @Override
    public String getClearlyInsufficientFormat() {
        return "Duidelijk tekort aan het element <b>%s</b>\n";
    }

    @Override
    public String getPossiblyInsufficientFormat() {
        return "Waarschijnlijk tekort aan het element <b>%s</b>\n";
    }

    @Override
    public String getRestartMessage() {
        return "\nDruk op /start om de resultaten te resetten en de test opnieuw te beginnen.";
    }

    @Override
    public String getGoAhead() {
        return "Vooruit";
    }
}
