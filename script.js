const STORAGE_KEY = "copaFifaEscolar:bracket:v1";

const FLAG_PATH = "assets/flags/";

const TEAMS = [
  { nome: "Brasil", slug: "brasil", bandeira: `${FLAG_PATH}brasil.png` },
  { nome: "Argentina", slug: "argentina", bandeira: `${FLAG_PATH}argentina.png` },
  { nome: "Fran\u00e7a", slug: "franca", bandeira: `${FLAG_PATH}franca.png` },
  { nome: "Alemanha", slug: "alemanha", bandeira: `${FLAG_PATH}alemanha.png` },
  { nome: "Espanha", slug: "espanha", bandeira: `${FLAG_PATH}espanha.png` },
  { nome: "Portugal", slug: "portugal", bandeira: `${FLAG_PATH}portugal.png` },
  { nome: "Inglaterra", slug: "inglaterra", bandeira: `${FLAG_PATH}inglaterra.png` },
  { nome: "It\u00e1lia", slug: "italia", bandeira: `${FLAG_PATH}italia.png` },
  { nome: "Holanda", slug: "holanda", bandeira: `${FLAG_PATH}holanda.png` },
  { nome: "B\u00e9lgica", slug: "belgica", bandeira: `${FLAG_PATH}belgica.png` },
  { nome: "Cro\u00e1cia", slug: "croacia", bandeira: `${FLAG_PATH}croacia.png` },
  { nome: "Uruguai", slug: "uruguai", bandeira: `${FLAG_PATH}uruguai.png` },
  { nome: "Jap\u00e3o", slug: "japao", bandeira: `${FLAG_PATH}japao.png` },
  { nome: "Coreia do Sul", slug: "coreia-sul", bandeira: `${FLAG_PATH}coreia-sul.png` },
  { nome: "M\u00e9xico", slug: "mexico", bandeira: `${FLAG_PATH}mexico.png` },
  { nome: "Estados Unidos", slug: "estados-unidos", bandeira: `${FLAG_PATH}estados-unidos.png` },
  { nome: "Marrocos", slug: "marrocos", bandeira: `${FLAG_PATH}marrocos.png` },
  { nome: "Senegal", slug: "senegal", bandeira: `${FLAG_PATH}senegal.png` },
  { nome: "Camar\u00f5es", slug: "camaroes", bandeira: `${FLAG_PATH}camaroes.png` },
  { nome: "Gana", slug: "gana", bandeira: `${FLAG_PATH}gana.png` },
  { nome: "Col\u00f4mbia", slug: "colombia", bandeira: `${FLAG_PATH}colombia.png` },
  { nome: "Chile", slug: "chile", bandeira: `${FLAG_PATH}chile.png` },
  { nome: "Dinamarca", slug: "dinamarca", bandeira: `${FLAG_PATH}dinamarca.png` },
  { nome: "Su\u00ed\u00e7a", slug: "suica", bandeira: `${FLAG_PATH}suica.png` },
  { nome: "Su\u00e9cia", slug: "suecia", bandeira: `${FLAG_PATH}suecia.png` },
  { nome: "Pol\u00f4nia", slug: "polonia", bandeira: `${FLAG_PATH}polonia.png` },
  { nome: "Noruega", slug: "noruega", bandeira: `${FLAG_PATH}noruega.png` },
  { nome: "Turquia", slug: "turquia", bandeira: `${FLAG_PATH}turquia.png` },
  { nome: "Egito", slug: "egito", bandeira: `${FLAG_PATH}egito.png` },
  { nome: "Austr\u00e1lia", slug: "australia", bandeira: `${FLAG_PATH}australia.png` },
  { nome: "Canad\u00e1", slug: "canada", bandeira: `${FLAG_PATH}canada.png` },
  { nome: "Catar", slug: "catar", bandeira: `${FLAG_PATH}catar.png` },
  { nome: "Costa do Marfim", slug: "costa-marfim", bandeira: `${FLAG_PATH}costa-marfim.png` },
  { nome: "Ar\u00e1bia Saudita", slug: "arabia-saudita", bandeira: `${FLAG_PATH}arabia-saudita.png` },
  { nome: "Equador", slug: "equador", bandeira: `${FLAG_PATH}equador.png` },
  { nome: "Peru", slug: "peru", bandeira: `${FLAG_PATH}peru.png` },
  { nome: "Paraguai", slug: "paraguai", bandeira: `${FLAG_PATH}paraguai.png` },
  { nome: "S\u00e9rvia", slug: "servia", bandeira: `${FLAG_PATH}servia.png` },
  { nome: "Ir\u00e3", slug: "ira", bandeira: `${FLAG_PATH}ira.png` },
  { nome: "Gr\u00e9cia", slug: "grecia", bandeira: `${FLAG_PATH}grecia.png` },
  { nome: "\u00c1ustria", slug: "austria", bandeira: `${FLAG_PATH}austria.png` },
  { nome: "Esc\u00f3cia", slug: "escocia", bandeira: `${FLAG_PATH}escocia.png` },
  { nome: "Irlanda", slug: "irlanda", bandeira: `${FLAG_PATH}irlanda.png` },
  { nome: "Pa\u00eds de Gales", slug: "pais-de-gales", bandeira: `${FLAG_PATH}pais-de-gales.png` },
  { nome: "Ucr\u00e2nia", slug: "ucrania", bandeira: `${FLAG_PATH}ucrania.png` },
  { nome: "Tun\u00edsia", slug: "tunisia", bandeira: `${FLAG_PATH}tunisia.png` },
  { nome: "Arg\u00e9lia", slug: "argelia", bandeira: `${FLAG_PATH}argelia.png` },
  { nome: "Nig\u00e9ria", slug: "nigeria", bandeira: `${FLAG_PATH}nigeria.png` }
];

const app = document.querySelector("#app");
const resetButton = document.querySelector("#resetButton");

let state = loadState();

function createInitialState() {
  return {
    screen: "home",
    participants: [],
    rounds: [],
    championId: null,
    message: "",
    error: ""
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeState(JSON.parse(saved)) : createInitialState();
  } catch (error) {
    return createInitialState();
  }
}

function normalizeState(savedState) {
  const nextState = {
    ...createInitialState(),
    ...savedState
  };

  nextState.participants = (nextState.participants || []).map(normalizeParticipant);
  nextState.rounds = nextState.rounds || [];
  return nextState;
}

function normalizeParticipant(participant) {
  const team = findTeamForParticipant(participant);
  const country = team ? getTeamName(team) : participant.selecao || participant.country || "Selecao";
  const slug = team ? getTeamSlug(team) : slugify(country) || participant.teamId || "selecao";
  const flag = team
    ? getTeamFlag(team)
    : isImagePath(participant.bandeira)
      ? participant.bandeira
      : `${FLAG_PATH}${slug}.png`;
  const name = participant.nome || participant.name || "Participante";

  return {
    ...participant,
    id: participant.id || createId(),
    nome: name,
    name,
    selecao: country,
    country,
    bandeira: flag,
    flag,
    slug,
    teamId: slug
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function hasSavedCompetition() {
  return Boolean(state.participants.length || state.rounds.length || state.championId);
}

function startNewCompetition() {
  state = createInitialState();
  state.screen = "registration";
  saveState();
  render();
}

function continueCompetition() {
  if (!hasSavedCompetition()) {
    return;
  }

  if (state.championId) {
    state.screen = "champion";
  } else if (state.rounds.length) {
    state.screen = "bracket";
  } else {
    state.screen = "registration";
  }

  saveState();
  render();
}

function resetCompetition() {
  localStorage.removeItem(STORAGE_KEY);
  state = createInitialState();
  render();
}

function getTeamSlug(team) {
  return team?.slug || team?.id || "";
}

function getTeamName(team) {
  return team?.nome || team?.country || "Selecao";
}

function getTeamFlag(team) {
  return team?.bandeira || team?.flag || `${FLAG_PATH}${getTeamSlug(team)}.png`;
}

function findTeamForParticipant(participant) {
  const participantSelectionSlug = slugify(participant.selecao || participant.country || "");

  return TEAMS.find((team) => {
    const slug = getTeamSlug(team);
    const name = getTeamName(team);
    return (
      slug === participant.teamId ||
      slug === participant.slug ||
      slug === participantSelectionSlug ||
      name === participant.selecao ||
      name === participant.country ||
      getTeamFlag(team) === participant.bandeira ||
      getTeamFlag(team) === participant.flag
    );
  });
}

function isImagePath(value) {
  return typeof value === "string" && /\.(png|jpe?g|webp|svg)$/i.test(value);
}

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getAvailableTeams() {
  const teamUsage = getTeamUsage();
  return TEAMS.filter((team) => teamUsage.get(getTeamSlug(team)) === 0);
}

function getTeamUsage() {
  const teamUsage = new Map(TEAMS.map((team) => [getTeamSlug(team), 0]));

  state.participants.forEach((participant) => {
    const teamId = participant.teamId || participant.slug;

    if (teamUsage.has(teamId)) {
      teamUsage.set(teamId, teamUsage.get(teamId) + 1);
    }
  });

  return teamUsage;
}

function drawAvailableTeam() {
  const availableTeams = getAvailableTeams();

  if (availableTeams.length) {
    return availableTeams[Math.floor(Math.random() * availableTeams.length)];
  }

  // After every selection has appeared once, prefer the least-used teams.
  const teamUsage = getTeamUsage();
  const smallestUsage = Math.min(...teamUsage.values());
  const leastUsedTeams = TEAMS.filter(
    (team) => teamUsage.get(getTeamSlug(team)) === smallestUsage
  );

  return leastUsedTeams[Math.floor(Math.random() * leastUsedTeams.length)];
}

function addParticipant(name) {
  const cleanName = name.trim().replace(/\s+/g, " ");

  if (!cleanName) {
    setFeedback("Digite o nome do aluno.", true);
    return;
  }

  const selectedTeam = drawAvailableTeam();

  if (!selectedTeam) {
    setFeedback("Todas as seleções disponíveis já foram sorteadas.", true);
    return;
  }

  state.participants.push({
    id: createId(),
    nome: cleanName,
    name: cleanName,
    slug: getTeamSlug(selectedTeam),
    teamId: getTeamSlug(selectedTeam),
    selecao: getTeamName(selectedTeam),
    country: getTeamName(selectedTeam),
    bandeira: getTeamFlag(selectedTeam),
    flag: getTeamFlag(selectedTeam)
  });

  setFeedback(`${cleanName} recebeu ${getTeamName(selectedTeam)}.`);
}

function removeParticipant(participantId) {
  state.participants = state.participants.filter((participant) => participant.id !== participantId);
  setFeedback("Participante removido.");
}

function finishRegistration() {
  if (state.participants.length < 2) {
    setFeedback("Cadastre pelo menos 2 participantes.", true);
    return;
  }

  const shuffledIds = shuffle(state.participants.map((participant) => participant.id));
  state.rounds = [];
  state.championId = null;
  state.screen = "bracket";
  state.message = "Confrontos sorteados.";
  state.error = "";
  createInitialRound(shuffledIds);
  saveState();
  render();
}

function createInitialRound(participantIds) {
  const setup = getInitialBracketSetup(participantIds);

  if (!setup.hasPreliminary) {
    createRound(participantIds);
    return;
  }

  createRound(setup.preliminaryIds, {
    name: "Preliminar",
    type: "preliminary",
    byeIds: setup.byeIds
  });
}

function getInitialBracketSetup(participantIds) {
  const total = participantIds.length;
  const mainSize = isPowerOfTwo(total) ? total : getPreviousPowerOfTwo(total);
  const preliminaryGames = total - mainSize;
  const preliminaryPlayerCount = preliminaryGames * 2;

  return {
    mainSize,
    preliminaryGames,
    hasPreliminary: preliminaryGames > 0,
    preliminaryIds: participantIds.slice(0, preliminaryPlayerCount),
    byeIds: participantIds.slice(preliminaryPlayerCount)
  };
}

function isPowerOfTwo(value) {
  return value > 0 && (value & (value - 1)) === 0;
}

function getPreviousPowerOfTwo(value) {
  let power = 1;

  while (power * 2 < value) {
    power *= 2;
  }

  return power;
}

// Creates a knockout column. Optional byeIds are shown in this same phase as direct qualifiers.
function createRound(participantIds, options = {}) {
  if (participantIds.length === 1) {
    state.championId = participantIds[0];
    state.screen = "champion";
    return;
  }

  const roundNumber = state.rounds.length + 1;
  const matches = [];
  const byeIds = options.byeIds || [];

  for (let index = 0; index < participantIds.length; index += 2) {
    const player1Id = participantIds[index];
    const player2Id = participantIds[index + 1] || null;

    matches.push({
      id: createId(),
      player1Id,
      player2Id,
      score1: "",
      score2: "",
      winnerId: player2Id ? null : player1Id,
      loserId: null,
      penaltyWinnerId: null,
      status: player2Id ? "pending" : "bye"
    });
  }

  byeIds.forEach((playerId) => {
    matches.push({
      id: createId(),
      player1Id: playerId,
      player2Id: null,
      score1: "",
      score2: "",
      winnerId: playerId,
      loserId: null,
      penaltyWinnerId: null,
      status: "bye"
    });
  });

  state.rounds.push({
    id: createId(),
    number: roundNumber,
    name: options.name || getRoundName(participantIds.length, roundNumber),
    type: options.type || "main",
    matches
  });
}

function updateScore(matchId, side, value) {
  const match = findMatch(matchId);

  if (!match || match.status !== "pending") {
    return;
  }

  const cleanValue = value === "" ? "" : String(Math.max(0, Math.min(99, Number(value) || 0)));

  if (side === "1") {
    match.score1 = cleanValue;
  } else {
    match.score2 = cleanValue;
  }

  saveState();
  render();
}

function chooseWinner(matchId, winnerId) {
  const match = findMatch(matchId);

  if (!match || match.status !== "pending") {
    return;
  }

  const score1 = parseScore(match.score1);
  const score2 = parseScore(match.score2);

  if (score1 === null || score2 === null) {
    setFeedback("Preencha o placar antes de escolher o vencedor.", true, false);
    return;
  }

  const biggerScoreWinner =
    score1 > score2 ? match.player1Id : score2 > score1 ? match.player2Id : null;

  if (biggerScoreWinner && winnerId !== biggerScoreWinner) {
    setFeedback("O vencedor precisa ser quem fez mais gols.", true, false);
    return;
  }

  match.winnerId = winnerId;
  match.loserId = match.player1Id === winnerId ? match.player2Id : match.player1Id;
  match.penaltyWinnerId = score1 === score2 ? winnerId : null;
  match.status = "done";

  const winner = getParticipant(winnerId);
  state.message = `${getParticipantName(winner)} avançou.`;
  state.error = "";

  advanceIfRoundIsComplete();
  saveState();
  render();
}

function advanceIfRoundIsComplete() {
  const openRound = state.rounds[state.rounds.length - 1];

  if (!openRound || !isRoundComplete(openRound)) {
    return;
  }

  const winners = openRound.matches.map((match) => match.winnerId).filter(Boolean);

  if (winners.length === 1) {
    state.championId = winners[0];
    state.screen = "champion";
    return;
  }

  createRound(winners);
}

function isRoundComplete(round) {
  return round.matches.every((match) => match.status === "done" || match.status === "bye");
}

function getOpenRound() {
  return state.rounds.find((round) => !isRoundComplete(round));
}

function findMatch(matchId) {
  for (const round of state.rounds) {
    const match = round.matches.find((item) => item.id === matchId);

    if (match) {
      return match;
    }
  }

  return null;
}

function getParticipant(participantId) {
  return state.participants.find((participant) => participant.id === participantId);
}

function getParticipantName(participant) {
  return participant?.nome || participant?.name || "Participante";
}

function getParticipantCountry(participant) {
  return participant?.selecao || participant?.country || "Seleção";
}

function getParticipantFlag(participant) {
  return participant?.bandeira || participant?.flag || `${FLAG_PATH}${getParticipantSlug(participant)}.png`;
}

function getParticipantSlug(participant) {
  return participant?.slug || participant?.teamId || slugify(getParticipantCountry(participant));
}

function getFlagFallback(participant) {
  return getParticipantCountry(participant)
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase() || "SEL";
}

function renderFlag(participant, extraClass = "") {
  const country = getParticipantCountry(participant);
  const imagePath = getParticipantFlag(participant);

  return `
    <span class="flag ${extraClass}" data-fallback="${escapeHtml(country)}">
      <img src="${escapeHtml(imagePath)}" alt="Bandeira de ${escapeHtml(country)}" loading="lazy" />
      <span class="flag-fallback">${escapeHtml(getFlagFallback(participant))}</span>
    </span>
  `;
}

function getRoundName(totalPlayers, roundNumber) {
  if (totalPlayers <= 2) return "Final";
  if (totalPlayers <= 4) return "Semifinal";
  if (totalPlayers <= 8) return "Quartas";
  if (totalPlayers <= 16) return "Oitavas";
  return `Fase ${roundNumber}`;
}

function getNextPhaseName() {
  const openRound = getOpenRound();

  if (state.championId) {
    return "Campeão";
  }

  return openRound?.name || "Próxima fase";
}

function parseScore(score) {
  if (score === "" || score === null || score === undefined) {
    return null;
  }

  const number = Number(score);
  return Number.isFinite(number) ? number : null;
}

function canChooseWinner(match, participantId) {
  const score1 = parseScore(match.score1);
  const score2 = parseScore(match.score2);

  if (score1 === null || score2 === null || match.status !== "pending") {
    return false;
  }

  if (score1 === score2) {
    return true;
  }

  return score1 > score2 ? participantId === match.player1Id : participantId === match.player2Id;
}

function createId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function shuffle(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function setFeedback(message, isError = false, shouldRender = true) {
  state.message = isError ? "" : message;
  state.error = isError ? message : "";
  saveState();

  if (shouldRender) {
    render();
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function render() {
  resetButton.classList.toggle("hidden", !hasSavedCompetition());

  if (state.screen === "registration") {
    renderRegistration();
    return;
  }

  if (state.screen === "bracket") {
    renderBracket();
    return;
  }

  if (state.screen === "champion") {
    renderChampion();
    return;
  }

  renderHome();
}

function renderHome() {
  const saved = hasSavedCompetition();

  app.innerHTML = `
    <section class="home">
      <div class="hero-copy">
        <p class="eyebrow">Torneio escolar</p>
        <h1>Copa FIFA Escolar</h1>
        <p class="lead">Inscrições, seleções, placares, pênaltis e chaveamento mata-mata em uma tela pronta para a competição.</p>
        <div class="actions">
          <button class="primary-button" type="button" data-action="start">Iniciar nova competição</button>
          <button class="secondary-button" type="button" data-action="continue" ${saved ? "" : "disabled"}>Continuar competição salva</button>
        </div>
        ${saved ? `<span class="saved-pill">Competição salva no navegador</span>` : ""}
      </div>

      <div class="stadium-panel" aria-hidden="true">
        <div class="pitch-line"></div>
        <div class="scoreboard">
          <span>Copa FIFA Escolar</span>
          <strong>VS</strong>
          <span>Final valendo troféu</span>
        </div>
      </div>
    </section>
  `;
}

function renderRegistration() {
  app.innerHTML = `
    <section class="registration-layout">
      <div class="panel registration-panel">
        <div class="panel-header">
          <div>
            <h2>Inscrições</h2>
            <p>Digite o nome do aluno. A seleção será sorteada automaticamente.</p>
          </div>
        </div>

        <div class="panel-body">
          <form class="participant-form" data-form="participant">
            <div class="field">
              <label for="studentName">Nome do aluno</label>
              <input id="studentName" name="studentName" type="text" maxlength="44" autocomplete="off" placeholder="Ex.: João Silva" />
            </div>

            <button class="primary-button" type="submit">Adicionar participante</button>
            <div class="message ${state.error ? "error" : ""}">${escapeHtml(state.error || state.message || " ")}</div>
          </form>
        </div>

        <div class="stats">
          <div class="stat">
            <strong>${state.participants.length}</strong>
            <span>Inscritos</span>
          </div>
          <div class="stat">
            <strong>${getAvailableTeams().length}</strong>
            <span>Seleções livres</span>
          </div>
          <div class="stat">
            <strong>${getRegistrationStartLabel()}</strong>
            <span>Primeira fase</span>
          </div>
        </div>

        <div class="panel-body">
          <div class="form-actions">
            <button class="secondary-button" type="button" data-action="finish" ${state.participants.length < 2 ? "disabled" : ""}>Finalizar inscrições</button>
            <button class="danger-button" type="button" data-action="reset">Limpar campeonato</button>
          </div>
        </div>
      </div>

      ${renderRegistrationPreview()}
    </section>
  `;

  document.querySelector("#studentName")?.focus();
}

function getRegistrationStartLabel() {
  if (state.participants.length < 2) {
    return "-";
  }

  const setup = getInitialBracketSetup(state.participants.map((participant) => participant.id));
  return setup.hasPreliminary ? "Preliminar" : getRoundName(state.participants.length, 1);
}

function renderRegistrationPreview() {
  if (!state.participants.length) {
    return `
      <div class="panel preview-panel">
        <div class="panel-header">
          <div>
            <h2>Prévia do chaveamento</h2>
            <p>Os cards aparecerão aqui conforme os alunos forem cadastrados.</p>
          </div>
        </div>
        <div class="panel-body">
          <div class="empty-state">Adicione participantes para montar a prévia da Copa.</div>
        </div>
      </div>
    `;
  }

  const ids = state.participants.map((participant) => participant.id);
  const setup = getInitialBracketSetup(ids);

  return `
    <div class="panel preview-panel">
      <div class="panel-header">
        <div>
          <h2>Prévia do chaveamento</h2>
          <p>${getPreviewDescription(setup)}</p>
        </div>
        <span class="phase-chip">${state.participants.length} inscritos</span>
      </div>
      <div class="panel-body">
        <div class="preview-bracket">
          ${
            setup.hasPreliminary
              ? renderPreviewPreliminary(setup)
              : renderPreviewDirect(ids)
          }
          <section class="preview-column final-preview">
            <h3>Campeão</h3>
            <div class="champion-placeholder">Aguardando disputa</div>
          </section>
        </div>
      </div>
    </div>
  `;
}

function getPreviewDescription(setup) {
  if (!setup.hasPreliminary) {
    return `Começa direto em ${getRoundName(state.participants.length, 1)}.`;
  }

  return `${setup.preliminaryGames} ${setup.preliminaryGames === 1 ? "jogo preliminar" : "jogos preliminares"} e ${setup.byeIds.length} ${setup.byeIds.length === 1 ? "BYE" : "BYEs"}.`;
}

function renderPreviewDirect(ids) {
  return `
    <section class="preview-column">
      <h3>${getRoundName(ids.length, 1)}</h3>
      <div class="preview-matches">
        ${chunkPairs(ids).map((pair, index) => renderPreviewMatch(pair, index)).join("")}
      </div>
    </section>
  `;
}

function renderPreviewPreliminary(setup) {
  return `
    <section class="preview-column">
      <h3>Preliminar</h3>
      <div class="preview-matches">
        ${chunkPairs(setup.preliminaryIds).map((pair, index) => renderPreviewMatch(pair, index)).join("")}
        ${setup.byeIds.map((id) => renderPreviewBye(id)).join("")}
      </div>
    </section>
    <section class="preview-column">
      <h3>${getRoundName(setup.mainSize, 2)}</h3>
      <div class="preview-main-note">${setup.mainSize} classificados após a preliminar</div>
    </section>
  `;
}

function chunkPairs(ids) {
  const pairs = [];

  for (let index = 0; index < ids.length; index += 2) {
    pairs.push([ids[index], ids[index + 1]].filter(Boolean));
  }

  return pairs;
}

function renderPreviewMatch(pair, index) {
  return `
    <article class="preview-match">
      <strong>Jogo ${index + 1}</strong>
      ${pair.map((id) => renderPreviewParticipantCard(getParticipant(id))).join("")}
    </article>
  `;
}

function renderPreviewBye(participantId) {
  const participant = getParticipant(participantId);

  return `
    <article class="preview-match bye-preview">
      <strong>BYE</strong>
      ${renderPreviewParticipantCard(participant)}
      <span class="auto-note">Avançou direto</span>
    </article>
  `;
}

function renderPreviewParticipantCard(participant) {
  return `
    <div class="participant-card seed-card">
      ${renderFlag(participant)}
      <span>
        <strong>${escapeHtml(getParticipantName(participant))}</strong>
        <small>${escapeHtml(getParticipantCountry(participant))}</small>
      </span>
      <button class="remove-button" type="button" title="Remover participante" data-action="remove" data-id="${participant.id}">×</button>
    </div>
  `;
}

function renderBracket() {
  const openRound = getOpenRound();
  const champion = state.championId ? getParticipant(state.championId) : null;

  app.innerHTML = `
    <section class="bracket-page">
      <div class="bracket-header">
        <div>
          <h2>Chaveamento da Copa</h2>
          <p class="${state.error ? "message error" : ""}">${escapeHtml(state.error || state.message || "Resultados salvos no navegador.")}</p>
        </div>
        <div class="bracket-toolbar">
          <span class="status-chip">${escapeHtml(champion ? "Campeão definido" : getNextPhaseName())}</span>
          <button class="danger-button" type="button" data-action="reset">Reiniciar campeonato</button>
        </div>
      </div>

      <div class="bracket-scroll">
        <div class="bracket">
          ${state.rounds.map(renderRoundColumn).join("")}
          ${renderChampionColumn(champion, openRound)}
        </div>
      </div>
    </section>
  `;
}

function renderRoundColumn(round, index) {
  const gap = Math.min(18 + index * 34, 118);

  return `
    <section class="round-column ${round.type === "preliminary" ? "preliminary-column" : ""}">
      <div class="round-header">
        <h3>${escapeHtml(round.name)}</h3>
        <span class="phase-chip">${round.matches.length} ${round.matches.length === 1 ? "jogo" : "jogos"}</span>
      </div>
      <div class="matches-stack" style="--round-gap: ${gap}px">
        ${round.matches.map((match, matchIndex) => renderMatchCard(match, matchIndex)).join("")}
      </div>
    </section>
  `;
}

function renderMatchCard(match, index) {
  if (match.status === "bye") {
    return renderByeCard(match, index);
  }

  const player1 = getParticipant(match.player1Id);
  const player2 = getParticipant(match.player2Id);
  const score1 = parseScore(match.score1);
  const score2 = parseScore(match.score2);
  const isTie = score1 !== null && score2 !== null && score1 === score2;
  const resultText = match.status === "done"
    ? match.penaltyWinnerId
      ? "Pênaltis"
      : "Finalizado"
    : isTie
      ? "Pênaltis"
      : "Em aberto";

  return `
    <article class="match-card">
      <div class="match-top">
        <strong>Jogo ${index + 1}</strong>
        <span class="result-chip">${resultText}</span>
      </div>
      <div class="teams">
        ${renderTeamRow(player1, match, "1")}
        ${renderTeamRow(player2, match, "2")}
      </div>
      <div class="match-footer">
        ${renderMatchControls(match)}
      </div>
    </article>
  `;
}

function renderByeCard(match, index) {
  const player = getParticipant(match.player1Id);

  return `
    <article class="match-card">
      <div class="match-top">
        <strong>Jogo ${index + 1}</strong>
        <span class="result-chip">Automático</span>
      </div>
      <div class="bye-card">
        <div class="bye-player">
          ${renderFlag(player)}
          <span>
            <strong class="team-name">${escapeHtml(getParticipantName(player))}</strong>
            <span class="team-country">${escapeHtml(getParticipantCountry(player))}</span>
            <span class="auto-note">BYE • Avançou direto</span>
          </span>
        </div>
      </div>
    </article>
  `;
}

function renderTeamRow(player, match, side) {
  const isWinner = match.winnerId === player.id;
  const isLoser = match.loserId === player.id;
  const score = side === "1" ? match.score1 : match.score2;
  const disabled = match.status !== "pending" ? "disabled" : "";

  return `
    <div class="team-row ${isWinner ? "winner" : ""} ${isLoser ? "loser" : ""}">
      ${renderFlag(player)}
      <span>
        <strong class="team-name">${escapeHtml(getParticipantName(player))}</strong>
        <span class="team-country">${escapeHtml(getParticipantCountry(player))}</span>
      </span>
      <input class="score-input" type="number" min="0" max="99" inputmode="numeric" value="${escapeHtml(score)}" data-score="${side}" data-match="${match.id}" ${disabled} aria-label="Placar de ${escapeHtml(getParticipantName(player))}" />
    </div>
  `;
}

function renderMatchControls(match) {
  const player1 = getParticipant(match.player1Id);
  const player2 = getParticipant(match.player2Id);

  if (match.status === "done") {
    const winner = getParticipant(match.winnerId);
    const penalty = match.penaltyWinnerId ? " nos pênaltis" : "";
    return `<span class="match-note">Vencedor: ${escapeHtml(getParticipantName(winner))}${penalty}</span>`;
  }

  const score1 = parseScore(match.score1);
  const score2 = parseScore(match.score2);

  if (score1 === null || score2 === null) {
    return `<span class="match-note">Preencha o placar para liberar o vencedor.</span>`;
  }

  const tied = score1 === score2;
  const buttonClass = tied ? "penalty-button" : "winner-button";
  const label1 = tied ? `${getParticipantCountry(player1)} nos pênaltis` : `${getParticipantCountry(player1)} venceu`;
  const label2 = tied ? `${getParticipantCountry(player2)} nos pênaltis` : `${getParticipantCountry(player2)} venceu`;

  return `
    <div class="winner-grid">
      <button class="${buttonClass}" type="button" data-action="winner" data-match="${match.id}" data-id="${player1.id}" ${canChooseWinner(match, player1.id) ? "" : "disabled"}>
        ${escapeHtml(label1)}
      </button>
      <button class="${buttonClass}" type="button" data-action="winner" data-match="${match.id}" data-id="${player2.id}" ${canChooseWinner(match, player2.id) ? "" : "disabled"}>
        ${escapeHtml(label2)}
      </button>
    </div>
  `;
}

function renderChampionColumn(champion, openRound) {
  return `
    <section class="champion-column">
      <div class="champion-header">
        <h3>Campeão</h3>
        <span class="phase-chip">Troféu</span>
      </div>
      <div class="champion-slot">
        ${
          champion
            ? `
              <div class="champion-mini">
                ${renderFlag(champion)}
                <strong>${escapeHtml(getParticipantName(champion))}</strong>
                <span class="team-country">${escapeHtml(getParticipantCountry(champion))}</span>
                <button class="secondary-button" type="button" data-action="champion">Tela do campeão</button>
              </div>
            `
            : `<div class="champion-placeholder">${openRound ? "Aguardando final" : "Aguardando resultados"}</div>`
        }
      </div>
    </section>
  `;
}

function renderChampion() {
  const champion = getParticipant(state.championId);

  if (!champion) {
    state.screen = "bracket";
    render();
    return;
  }

  app.innerHTML = `
    <section class="champion-screen">
      <div class="confetti" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span><span></span>
      </div>
      <div class="champion-content">
        <div class="trophy" aria-hidden="true">&#127942;</div>
        <h1>Campeão da Copa FIFA Escolar</h1>
        <div class="champion-player">
          ${renderFlag(champion)}
          <span class="champion-name">${escapeHtml(getParticipantName(champion))}</span>
          <span class="champion-country">${escapeHtml(getParticipantCountry(champion))}</span>
        </div>
        <div class="champion-actions">
          <button class="secondary-button" type="button" data-action="bracket">Ver chaveamento</button>
          <button class="primary-button" type="button" data-action="start">Nova competição</button>
          <button class="ghost-button" type="button" data-action="home">Tela inicial</button>
        </div>
      </div>
    </section>
  `;
}

document.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-form='participant']");

  if (!form) {
    return;
  }

  event.preventDefault();
  const formData = new FormData(form);
  addParticipant(formData.get("studentName") || "");
});

document.addEventListener("input", (event) => {
  const input = event.target.closest("[data-score]");

  if (!input) {
    return;
  }

  updateScore(input.dataset.match, input.dataset.score, input.value);
});

document.addEventListener(
  "error",
  (event) => {
    const image = event.target;

    if (!(image instanceof HTMLImageElement) || !image.closest(".flag")) {
      return;
    }

    image.closest(".flag").classList.add("flag-failed");
  },
  true
);

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  event.preventDefault();
  const action = button.dataset.action;

  if (action === "home") {
    state.screen = "home";
    saveState();
    render();
  }

  if (action === "start") startNewCompetition();
  if (action === "continue") continueCompetition();
  if (action === "reset") resetCompetition();
  if (action === "remove") removeParticipant(button.dataset.id);
  if (action === "finish") finishRegistration();
  if (action === "winner") chooseWinner(button.dataset.match, button.dataset.id);

  if (action === "bracket") {
    state.screen = "bracket";
    saveState();
    render();
  }

  if (action === "champion") {
    state.screen = "champion";
    saveState();
    render();
  }
});

render();
