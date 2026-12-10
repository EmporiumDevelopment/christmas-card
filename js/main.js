/* Entry point: paint the scenes, then wire up each part of the card */
import { $ } from "./utils.js";
import { CARD } from "./config.js";
import { buildScene } from "./scenes/front.js";
import { buildRoom } from "./scenes/room.js";
import { initBackdrop } from "./scenes/backdrop.js";
import { initSky } from "./effects.js";
import { initMusic } from "./music.js";
import { initEnvelope } from "./envelope.js";
import { initCard } from "./card.js";
import { initLetter } from "./letter.js";
import { initSurprises } from "./surprises.js";

/* scenery */
initBackdrop();
$("scene").innerHTML = buildScene();
const [roomBg, roomFx] = buildRoom();
$("roomBg").innerHTML = roomBg;
$("roomFx").innerHTML = roomFx;
$("doneT").textContent = "Merry Christmas, " + CARD.to + "!";

/* behaviour */
initSky();
initMusic();
initEnvelope();
initCard();
initLetter();
initSurprises();
