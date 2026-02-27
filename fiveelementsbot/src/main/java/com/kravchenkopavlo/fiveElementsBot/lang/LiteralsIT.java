package com.kravchenkopavlo.fiveElementsBot.lang;

import java.util.List;

public class LiteralsIT extends Literals {

    public LiteralsIT() {
        super();
        final String questions =
                "Preferite stare all’aria aperta, sotto il cielo, piuttosto che in un ambiente confortevole.\tSpazio\t0,94\n" +
                "A volte avete la sensazione che qualcuno sia vicino a voi quando siete soli.\tSpazio\t0,94\n" +
                "Sentite che senza la natura vi manca qualcosa.\tSpazio\t0,94\n" +
                "Trovate spesso soluzioni inaspettate, avete delle «illuminazioni».\tSpazio\t0,94\n" +
                "L’idea di restare in montagna per la notte vi entusiasma.\tSpazio\t0,94\n" +
                "Siete convinti che ogni essere, ogni persona abbia diritto all’esistenza.\tSpazio\t0,94\n" +
                "Pensate che la diversità sia meglio della monotonia.\tSpazio\t0,94\n" +
                "Fate spesso sogni in cui volate.\tSpazio\t1,50\n" +
                "Vi accettate «così come siete», senza ignorare i vostri difetti ma senza esagerarli.\tSpazio\t0,94\n" +
                "In mezzo alla natura preferite stare in un campo o in un prato piuttosto che in una foresta.\tSpazio\t0,94\n" +
                "Siete una «persona d’azione». Preferite agire piuttosto che perdere tempo a riflettere troppo.\tFuoco\t1,33\n" +
                "Le decisioni prese d’istinto, per intuizione, spesso vi portano al successo.\tFuoco\t0,75\n" +
                "Gli altri apprezzano il vostro senso dell’umorismo.\tFuoco\t0,75\n" +
                "Vi considerano un «trascinatore», un iniziatore di azioni.\tFuoco\t0,75\n" +
                "Il vostro stile di comunicazione è iniziare la conversazione per primi.\tFuoco\t0,75\n" +
                "Per voi è adatta l’espressione «pronto a partire in un attimo».\tFuoco\t0,75\n" +
                "Vi piace dedicarvi alla creatività, creare qualcosa di nuovo vi dà molto piacere.\tFuoco\t1,50\n" +
                "Se iniziate qualcosa, di solito portate a termine ciò che avete cominciato.\tFuoco\t1,33\n" +
                "Siete una persona gioiosa.\tFuoco\t1,33\n" +
                "Su di voi è applicabile l’espressione «scoppia come la polvere da sparo».\tFuoco\t0,75\n" +
                "Vi piace un lavoro che richiede costanza, precisione e meticolosità.\tTerra\t1,33\n" +
                "Avete bisogno di una grande quantità di informazioni per prendere una decisione.\tTerra\t0,86\n" +
                "Il processo decisionale per voi non è veloce, poiché richiede accuratezza e riflessione.\tTerra\t1,34\n" +
                "Mostrate raramente i vostri veri sentimenti.\tTerra\t0,86\n" +
                "Tra un’opzione abituale e una potenzialmente più vantaggiosa — sceglierete quella abituale.\tTerra\t0,86\n" +
                "Spesso vi capita che gli altri vi spronino.\tTerra\t0,86\n" +
                "I vostri sogni sono per lo più senza immagini oniriche.\tTerra\t0,86\n" +
                "Dimenticate molto raramente qualcosa di importante.\tTerra\t0,86\n" +
                "Le vostre convinzioni si distinguono per la loro costanza.\tTerra\t1,33\n" +
                "È difficile farvi perdere l’equilibrio interiore.\tTerra\t0,86\n" +
                "Vi capita spesso di pensare a come si potrebbe fare qualcosa meglio.\tAria\t0,75\n" +
                "Seguite le notizie dal mondo scientifico.\tAria\t0,75\n" +
                "Vi interessano le notizie sul cinema e sulla letteratura.\tAria\t0,75\n" +
                "Per voi è più caratteristico riflettere rapidamente che in modo approfondito.\tAria\t0,75\n" +
                "«Catturate» velocemente le cose.\tAria\t1,50\n" +
                "Siete una persona curiosa.\tAria\t0,75\n" +
                "Avete la reputazione di essere un inventore, un generatore di idee.\tAria\t1,33\n" +
                "La vostra rapidità di apprendimento è il vostro punto di forza.\tAria\t1,33\n" +
                "Siete considerati, a ragione, una persona intelligente.\tAria\t1,33\n" +
                "Pianificate con sicurezza sia il vostro presente che il vostro futuro.\tAria\t0,75\n" +
                "Vi chiamano una persona «che perdona facilmente».\tAcqua\t0,86\n" +
                "Per voi è molto importante una buona atmosfera nel vostro gruppo.\tAcqua\t0,86\n" +
                "Interagire con altre persone vi porta quasi sempre sincera gioia.\tAcqua\t1,50\n" +
                "Vi adattate rapidamente in nuovi gruppi.\tAcqua\t0,86\n" +
                "Trovate facilmente un approccio alle persone.\tAcqua\t1,25\n" +
                "Siete in grado di risolvere un conflitto tra altre persone.\tAcqua\t0,86\n" +
                "Non vi è difficile sopportare i disagi.\tAcqua\t0,86\n" +
                "Avete molti amici e conoscenti.\tAcqua\t0,86\n" +
                "Sapete «adattarvi» al vostro interlocutore.\tAcqua\t0,86\n" +
                "Avete un’empatia ben sviluppata, sentite gli altri.\tAcqua\t1,25";

        for (String line : questions.split("\n")) {
            final String[] data = line.split("\t");
            texts.add(data[0]);
            element.add(data[1]);
            weight.add(Double.parseDouble(data[2].replace(",", ".")));
        }
        answers.addAll(List.of("Completamente in disaccordo", "Piuttosto in disaccordo", "Piuttosto d’accordo", "Completamente d’accordo"));
    }

    @Override
    public String getStartText() {
        return "La medicina tibetana afferma che l’essere umano è composto da cinque elementi di base: " +
                "spazio, aria, acqua, fuoco, terra. \n" +
                "Se sono in equilibrio, ci sentiamo felici, sani e pensiamo con chiarezza.\n" +
                "Questo bot vi porrà 50 domande per una diagnosi. " +
                "Così potrete determinare quali dei 5 elementi in voi sono insufficientemente espressi " +
                "e quali, al contrario, sono eccessivamente pronunciati. \n" +
                "Scegliete la lingua più comoda per voi oppure premete " + getGoAhead() + " per continuare in italiano.";
    }

    @Override
    public String getRoadMapMsgText() {
        return "Il test si svolgerà nel modo seguente:\n" +
                "Sul schermo appariranno a turno varie affermazioni, sotto di esse verranno visualizzati i pulsanti con le risposte. " +
                "Dovrete indicare quanto siete d’accordo con l’affermazione, premendo il pulsante corrispondente.";
    }

    @Override
    public String getRoadMapBtnText() {
        return "Iniziare il test";
    }

    @Override
    public String getNextQuestionTextFormat() {
        return "Domanda %s di 50:\nIn che misura siete d’accordo con l’affermazione:\n\n<b>%s</b>";
    }

    @Override
    public String getResultsChart() {
        return "Diagramma dei risultati";
    }

    @Override
    public String getAverage() {
        return "In media";
    }

    @Override
    public String getLowExpressionOfAllElements() {
        return "Bassa espressione di tutti gli elementi.\n";
    }

    @Override
    public String getHighExpressionOfAllElements() {
        return "Alta espressione di tutti gli elementi.\n";
    }

    @Override
    public String getNormalExpressionOfAllElements() {
        return "Espressione degli elementi nella norma.\n";
    }

    @Override
    public String getClearlyExcessiveFormat() {
        return "Eccesso chiaramente espresso dell’elemento <b>%s</b>\n";
    }

    @Override
    public String getPossiblyExcessiveFormat() {
        return "Possibile eccesso dell’elemento <b>%s</b>\n";
    }

    @Override
    public String getClearlyInsufficientFormat() {
        return "Carenza chiaramente espressa dell’elemento <b>%s</b>\n";
    }

    @Override
    public String getPossiblyInsufficientFormat() {
        return "Possibile carenza dell’elemento <b>%s</b>\n";
    }

    @Override
    public String getRestartMessage() {
        return "\nPremete /start per azzerare i risultati e ricominciare il test.";
    }

    @Override
    public String getGoAhead() {
        return "Avanti";
    }
}
