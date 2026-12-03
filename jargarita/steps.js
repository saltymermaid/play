// Step-by-step methods, two-jar order: rim the big jam jar first, shake in the shaker jar, strain in.
// Steps never name amounts, so they stay right when the card is scaled ×2 or ×4.
(function () {
  const en = {
    rim: x => `Rim the big jam jar: run a lime wedge around the outside of the lip, then roll the edge through ${x} on a small plate. Fill it with ice.`,
    rimWet: x => `Rim the big jam jar: dampen the outside of the lip with a little water, then roll the edge through ${x} on a small plate. Fill it with ice.`,
    jam: "In the shaker jar, stir the jam into the tequila until it loosens.",
    shake: x => `Add the ${x} and a handful of ice. Lid on, shake hard for 15 seconds.`,
    pour: "Crack the lid open and strain the drink into the big jam jar over the fresh ice.",
    press: "In the shaker jar, press the mint leaves with the back of a spoon to bruise them. Add the tequila and jam and stir until the jam loosens.",
    warm: "Take the lid off the mini jar and microwave the spread for 10 seconds so it loosens, then scrape it into the shaker jar."
  };
  const de = {
    rim: x => `Das große Marmeladenglas vorbereiten: eine Limettenspalte außen um den Rand ziehen, dann den Rand auf einem kleinen Teller durch ${x} rollen. Mit Eis füllen.`,
    rimWet: x => `Das große Marmeladenglas vorbereiten: den Rand außen mit etwas Wasser anfeuchten, dann auf einem kleinen Teller durch ${x} rollen. Mit Eis füllen.`,
    jam: "Im Schüttelglas die Konfitüre im Tequila verrühren, bis sie sich löst.",
    shake: x => `${x} und eine Handvoll Eis dazugeben. Deckel drauf und 15 Sekunden kräftig schütteln.`,
    pour: "Den Deckel einen Spalt öffnen und den Drink über das frische Eis ins große Glas abseihen.",
    press: "Im Schüttelglas die Minzblätter mit einem Löffelrücken andrücken. Tequila und Konfitüre dazu und verrühren, bis sich die Konfitüre löst.",
    warm: "Den Aufstrich ohne Deckel 10 Sekunden in die Mikrowelle stellen, damit er weich wird, dann ins Schüttelglas kratzen."
  };
  const E = en, D = de;

  const us = [
    /* 1 */ [E.rim("cinnamon sugar"), E.jam, E.shake("margarita mix, cider"), E.pour, "Slice 3 or 4 thin slices of apple, fan them out and tuck them over the rim."],
    /* 2 */ [E.rim("brown sugar mixed with a pinch of salt"), E.jam, E.shake("margarita mix, lime juice"), E.pour, "Grate a little nutmeg over the top."],
    /* 3 */ [E.rim("salt"), E.jam, E.shake("margarita mix"), E.pour, "Top with ginger beer and give it one gentle stir.", "Spear a dried apricot on a pick and rest it across the jar."],
    /* 4 */ [E.rim("sugar"), E.jam, E.shake("margarita mix, orange bitters"), E.pour, "Dust a pinch of ground cardamom on top. Twist a strip of orange peel over the drink to release its oil, then drop it in."],
    /* 5 */ [E.rim("salt"), E.jam, E.shake("margarita mix"), E.pour, "Top with grapefruit soda and stir once.", "Tuck a grapefruit wedge onto the rim."],
    /* 6 */ [E.rim("salt"), "In the shaker jar, press the basil leaves with the back of a spoon to bruise them. Add the tequila and jam and stir until the jam loosens.", E.shake("margarita mix"), E.pour + " The basil stays behind.", "Float a fresh basil leaf on top."],
    /* 7 */ [E.rim("Tajín"), E.jam, E.shake("margarita mix, lime juice"), E.pour, "Cut a thin lime wheel, slit it to the center and sit it on the rim."],
    /* 8 */ [E.rim("sugar"), E.jam, E.shake("margarita mix, lemon juice"), E.pour, "Twist a strip of lemon peel over the drink and drop it in. Add a lavender sprig if you have one."],
    /* 9 */ ["Rim the big jam jar: spread a thin ring of chamoy around the outside of the lip with your finger, then roll the edge through Tajín. Fill it with ice.", E.jam, E.shake("margarita mix"), E.pour, "Cut a slice of mango, notch it and hang it on the rim."],
    /* 10 */ [E.rim("smoked salt (or plain salt)"), "In the shaker jar, stir the jam into the tequila and mezcal until it loosens.", E.shake("margarita mix"), E.pour, "Cut a thin lime wheel, slit it to the center and sit it on the rim."],
    /* 11 */ [E.rim("salt"), E.jam, E.shake("margarita mix"), E.pour, "Hold a spoon upside down just above the drink and pour the Grand Marnier slowly over its back so it floats on top.", "Add an orange wheel to the rim."],
    /* 12 */ [E.rim("salt mixed with cracked black pepper"), E.jam, "Add the margarita mix, one jalapeño slice and a handful of ice. Lid on, shake hard for 15 seconds.", E.pour, "Float a fresh jalapeño slice on top."],
    /* 13 */ ["Rim the big jam jar: run a lime wedge around the outside of the lip, then roll half the edge through salt and the other half through sugar. Fill it with ice.", E.press, E.shake("margarita mix, pineapple juice"), E.pour, "Tuck a mint sprig and a pineapple leaf into the ice."],
    /* 14 */ ["Earlier in the day, brew the chamomile tea strong and chill it in the fridge.", E.rim("sugar"), E.jam, E.shake("margarita mix, chilled tea"), E.pour, "Thread three raspberries onto a pick and rest it across the jar."],
    /* 15 */ [E.rim("sugar"), E.jam, E.shake("margarita mix"), E.pour, "Top with prosecco and stir once, gently.", "Cut a strawberry in half and perch it on the rim."],
    /* 16 */ ["Rim the big jam jar: run a lime wedge around the outside of the lip, then roll the edge through Tajín. No ice in the jar for this one.", "Put the tequila, margarita mix, the whole mini jar of jam and the ice in a blender. No shaker jar tonight.", "Blend until smooth and pour it into the rimmed jar.", "Perch a whole strawberry on the rim."],
    /* 17 */ [E.rim("sugar"), E.jam, E.shake("margarita mix"), E.pour, "Top with club soda and stir once.", "Add a sliced strawberry, and a split vanilla bean if you're feeling fancy."],
    /* 18 */ [E.rim("salt"), E.jam, E.shake("margarita mix, orange liqueur"), E.pour, "Cut a mandarin wheel, slit it to the center and sit it on the rim."],
    /* 19 */ [E.rim("salt"), E.jam, "Add the margarita mix, a rosemary sprig and a handful of ice. Lid on, shake hard for 15 seconds.", E.pour, "Light the tip of a fresh rosemary sprig for a second, blow it out, and stand it in the drink."],
    /* 20 */ [E.rim("salt"), "In the shaker jar, stir the jam and the grated ginger into the tequila until the jam loosens.", E.shake("margarita mix"), E.pour + " The ginger bits stay behind.", "Cut a peach slice, notch it and hang it on the rim."],
    /* 21 */ [E.rim("sugar") + " Crushed ice is best here if you have it.", E.press, E.shake("margarita mix, lime juice"), E.pour, "Add a mint sprig and drop in a few blueberries."],
    /* 22 */ ["Heat the milk until it steams, on the stove or in the microwave.", "Pour it into a mug and whisk in the spread until smooth.", "Stir in the tequila and the pinch of cinnamon.", "Top with whipped cream and a dusting of cinnamon. No rim, no jar: it's a mug night."],
    /* 23 */ ["Rim the big jam jar: dampen half of the outside of the lip with a little water, then press that half into flaky salt. Fill it with ice.", "In the shaker jar, stir the spread into the warm espresso until it dissolves.", E.shake("tequila, coffee liqueur"), E.pour, "Float three coffee beans on the foam."],
    /* 24 */ [E.rimWet("cocoa powder mixed with sugar"), E.warm, "Add the tequila, half-and-half, coffee liqueur and a handful of ice. Lid on, shake extra hard for 20 seconds.", E.pour, "Drop a raspberry on top."]
  ];

  const deDays = [
    /* 1 */ [D.rim("Zimtzucker"), D.jam, D.shake("Margarita-Mix, Apfelsaft"), D.pour, "Drei, vier dünne Apfelscheiben auffächern und an den Rand stecken."],
    /* 2 */ [D.rim("Zucker"), D.jam, D.shake("Margarita-Mix"), D.pour, "Einen Löffel umgedreht knapp über den Drink halten und den Rotwein langsam über den Löffelrücken gießen, damit er oben eine rote Schicht bildet.", "Ein paar Waldbeeren obenauf legen."],
    /* 3 */ [D.rim("Salz"), D.jam, D.shake("Margarita-Mix"), D.pour, "Mit Ginger Beer auffüllen und einmal sanft umrühren.", "Eine getrocknete Aprikose auf einen Spieß stecken und quer übers Glas legen."],
    /* 4 */ [D.rim("Zimtzucker"), "Im Schüttelglas die Konfitüre in Tequila und Birnenbrand verrühren, bis sie sich löst.", D.shake("Margarita-Mix"), D.pour, "Eine Mandarinenscheibe an den Rand stecken und einen Sternanis obenauf legen."],
    /* 5 */ [D.rim("Salz"), D.jam, D.shake("Margarita-Mix"), D.pour, "Mit Grapefruit-Limo auffüllen und einmal umrühren.", "Eine Grapefruitspalte an den Rand stecken."],
    /* 6 */ [D.rimWet("Kakao mit Zucker"), D.warm, "Wodka, Kaffeelikör, Sahne und eine Handvoll Eis dazugeben. Deckel drauf und kräftig schütteln, bis es schäumt.", D.pour, "Etwas Schokolade darüber reiben."],
    /* 7 */ [D.rim("Tajín oder Chili-Limetten-Salz"), D.jam, D.shake("Margarita-Mix, Limettensaft"), D.pour, "Eine dünne Limettenscheibe bis zur Mitte einschneiden und auf den Rand setzen."],
    /* 8 */ [D.rim("Zucker"), D.jam, D.shake("Margarita-Mix, Zitronensaft"), D.pour, "Eine Zitronenzeste über dem Drink verdrehen und hineinlegen. Wer hat, steckt noch einen Lavendelzweig dazu."],
    /* 9 */ ["Das große Marmeladenglas vorbereiten: mit dem Finger einen dünnen Ring Chamoy außen um den Rand streichen, dann durch Tajín rollen. Mit Eis füllen.", D.jam, D.shake("Margarita-Mix"), D.pour, "Eine Mangoscheibe einschneiden und an den Rand hängen."],
    /* 10 */ [D.rim("Rauchsalz (oder normales Salz)"), "Im Schüttelglas die Konfitüre in Tequila und Mezcal verrühren, bis sie sich löst.", D.shake("Margarita-Mix"), D.pour, "Eine dünne Limettenscheibe bis zur Mitte einschneiden und auf den Rand setzen."],
    /* 11 */ ["Am Vortag eine Handvoll Weintrauben einfrieren.", "Das große Marmeladenglas vorbereiten: eine Limettenspalte außen um den Rand ziehen, dann durch Zucker rollen. Statt Eis kommen die gefrorenen Trauben hinein.", D.jam, D.shake("Margarita-Mix"), "Den Deckel einen Spalt öffnen und den Drink über die Trauben ins große Glas abseihen.", "Mit Riesling auffüllen.", "Drei gefrorene Trauben auf einen Spieß stecken und quer übers Glas legen."],
    /* 12 */ ["Das große Marmeladenglas vorbereiten: den Rand außen mit etwas Wasser anfeuchten und durch Kakao mit Zucker rollen. Einen Teelöffel Kirschkonfitüre auf den Boden löffeln, dann mit Eis füllen.", D.warm, "Wodka, Kirschwasser, Sahne und eine Handvoll Eis dazugeben. Deckel drauf und kräftig schütteln, bis es schäumt.", D.pour, "Eine Sahnehaube aufsetzen, Schokoraspeln darüber streuen und eine Kirsche obenauf legen."],
    /* 13 */ ["Das große Marmeladenglas vorbereiten: eine Limettenspalte außen um den Rand ziehen, dann die eine Hälfte durch Salz und die andere durch Zucker rollen. Mit Eis füllen.", D.press, D.shake("Margarita-Mix, Ananassaft"), D.pour, "Einen Minzzweig und ein Ananasblatt ins Eis stecken."],
    /* 14 */ ["Heute bleibt das Türchen zu: dafür kommt das Extra-Glas Kirschkonfitüre dran.", D.rim("Zucker"), "Im Schüttelglas die Kirschkonfitüre im Tequila verrühren, bis sie sich löst.", D.shake("Margarita-Mix"), D.pour, "Mit Sekt auffüllen und einmal sanft umrühren.", "Eine Kirsche oder eine Limettenscheibe an den Rand setzen."],
    /* 15 */ [D.rim("Zucker"), D.jam, D.shake("Margarita-Mix"), D.pour, "Mit Sekt auffüllen und einmal sanft umrühren.", "Eine Erdbeere halbieren und an den Rand setzen."],
    /* 16 */ [D.rimWet("Zimtzucker"), D.warm, "Wodka, Eierlikör, Milch und eine Handvoll Eis dazugeben. Deckel drauf und kräftig schütteln, bis es schäumt.", D.pour, "Frisch geriebene Muskatnuss darüber."],
    /* 17 */ [D.rim("Zucker"), D.jam, D.shake("Margarita-Mix"), D.pour, "Mit Sprudelwasser auffüllen und einmal umrühren.", "Eine Erdbeere in Scheiben dazu, für die Edel-Version noch eine aufgeschlitzte Vanilleschote."],
    /* 18 */ [D.rim("Salz"), D.jam, D.shake("Margarita-Mix, Orangenlikör"), D.pour, "Eine Mandarinenscheibe bis zur Mitte einschneiden und auf den Rand setzen."],
    /* 19 */ [D.rim("Salz"), D.jam, "Margarita-Mix, einen Rosmarinzweig und eine Handvoll Eis dazugeben. Deckel drauf und 15 Sekunden kräftig schütteln.", D.pour, "Die Spitze eines frischen Rosmarinzweigs kurz anzünden, auspusten und den Zweig ins Glas stellen."],
    /* 20 */ [D.rim("Salz"), "Im Schüttelglas Konfitüre und geriebenen Ingwer im Tequila verrühren, bis sich die Konfitüre löst.", D.shake("Margarita-Mix"), D.pour + " Der Ingwer bleibt im Schüttelglas.", "Eine Pfirsichscheibe einschneiden und an den Rand hängen."],
    /* 21 */ [D.rim("Zucker") + " Am besten mit Crushed Ice, falls vorhanden.", D.press, D.shake("Margarita-Mix, Limettensaft"), D.pour, "Einen Minzzweig und ein paar Heidelbeeren dazu."],
    /* 22 */ ["Die Milch erhitzen, bis sie dampft, auf dem Herd oder in der Mikrowelle.", "In eine Tasse gießen und den Aufstrich einrühren, bis alles glatt ist.", "Tequila und die Prise Zimt einrühren.", "Eine Sahnehaube drauf und mit Zimt bestäuben. Heute kein Rand und kein Glas: das ist ein Tassen-Abend."],
    /* 23 */ ["Das große Marmeladenglas vorbereiten: eine Hälfte des Rands außen mit etwas Wasser anfeuchten und in Fleur de Sel drücken. Mit Eis füllen.", "Im Schüttelglas den Aufstrich im warmen Espresso auflösen.", D.shake("Tequila, Kaffeelikör"), D.pour, "Drei Kaffeebohnen auf den Schaum legen."],
    /* 24 */ [D.rimWet("Kakao mit Zucker"), D.warm, "Tequila, Kaffeesahne, Kaffeelikör und eine Handvoll Eis dazugeben. Deckel drauf und 20 Sekunden extra kräftig schütteln.", D.pour, "Eine Himbeere obenauf legen."]
  ];

  const jokers = [
    ["Das große Marmeladenglas mit Eis füllen. Heute ohne Rand.", "Im Schüttelglas die Kirschkonfitüre im Wodka verrühren, bis sie sich löst.", D.shake("Limettensaft"), D.pour, "Mit Ginger Beer auffüllen und einmal umrühren.", "Eine Limettenspalte an den Rand stecken."],
    ["Einen starken schwarzen Tee kochen.", "Die Kirschkonfitüre in einer Tasse im heißen Tee auflösen.", "Den Wodka einrühren.", "Orangenscheibe und Zimtstange hineingeben. Heute kein Rand und kein Glas: das ist ein Tassen-Abend."],
    ["Das große Marmeladenglas vorbereiten: eine Limettenspalte außen um den Rand ziehen, dann durch Zucker rollen. Kein Eis.", "Die Kirschkonfitüre direkt im großen Glas im Wodka glattrühren. Heute braucht ihr kein Schüttelglas.", "Langsam mit kaltem Sekt auffüllen. Nicht schütteln, sonst sprudelt's über.", "Eine Kirsche hineinfallen lassen."]
  ];

  JAR.us.forEach((r, i) => { r.steps = us[i]; });
  JAR.de.forEach((r, i) => { r.steps = deDays[i]; });
  JAR.jokers.forEach((r, i) => { r.steps = jokers[i]; });
})();
