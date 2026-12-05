/* Films page: the "How Troro PPF is made" video. */
const FDATA = readData();
$('#play-explainer').addEventListener('click', () => openPlayer(FDATA.explainer));
