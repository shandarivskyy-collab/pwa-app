const state = {
    progress: loadProgress(),
    currentTopicId: 'variables',
    currentBlockId: null,
    currentStepIndex: 0
};

const elements = {
    menuScreen: document.getElementById('menuScreen'),
    topicScreen: document.getElementById('topicScreen'),
    learningScreen: document.getElementById('learningScreen'),
    topicsGrid: document.getElementById('topicsGrid'),
    progressOverview: document.getElementById('progressOverview'),
    totalPoints: document.getElementById('totalPoints'),
    userLevel: document.getElementById('userLevel'),
    topicTitle: document.getElementById('topicTitle'),
    topicDescription: document.getElementById('topicDescription'),
    topicPoints: document.getElementById('topicPoints'),
    topicMaxPoints: document.getElementById('topicMaxPoints'),
    blocksContainer: document.getElementById('blocksContainer'),
    stepTitle: document.getElementById('stepTitle'),
    stepCounter: document.getElementById('stepCounter'),
    progressFill: document.getElementById('progressFill'),
    theoryContent: document.getElementById('theoryContent'),
    taskContent: document.getElementById('taskContent'),
    theoryTitle: document.getElementById('theoryTitle'),
    theoryText: document.getElementById('theoryText'),
    codeExample: document.getElementById('codeExample'),
    taskTitle: document.getElementById('taskTitle'),
    taskDescription: document.getElementById('taskDescription'),
    taskInputArea: document.getElementById('taskInputArea'),
    nextStepBtn: document.getElementById('nextStepBtn'),
    backFromTopic: document.getElementById('backFromTopic'),
    backFromLearning: document.getElementById('backFromLearning')
};

function getTopicById(topicId) {
    return COURSE_DATA.topics.find(topic => topic.id === topicId);
}

function getCurrentBlock() {
    const topic = getTopicById(state.currentTopicId);
    return topic?.blocks.find(block => block.id === state.currentBlockId);
}

function showScreen(screenElement) {
    Object.values({
        menuScreen: elements.menuScreen,
        topicScreen: elements.topicScreen,
        learningScreen: elements.learningScreen
    }).forEach(element => element.classList.remove('active'));

    screenElement.classList.add('active');
}

function renderHeaderStats() {
    elements.totalPoints.textContent = state.progress.totalPoints;
    elements.userLevel.textContent = calculateLevel(state.progress.totalPoints);
}

function renderTopics() {
    elements.topicsGrid.innerHTML = COURSE_DATA.topics.map(topic => {
        const topicPoints = getTopicPoints(topic, state.progress);
        const topicMaxPoints = getTopicMaxPoints(topic);
        const progressPercent = topicMaxPoints === 0 ? 0 : Math.round((topicPoints / topicMaxPoints) * 100);

        return `
            <article class="topic-card" data-topic-id="${topic.id}" style="border-color: ${topic.accent}22;">
                <div class="topic-card-header">
                    <h3 class="topic-card-title">${escapeHtml(topic.title)}</h3>
                    <span class="topic-emoji">${topic.emoji}</span>
                </div>
                <p class="topic-card-progress">${escapeHtml(topic.description)}</p>
                <div class="pill-row">
                    <span class="pill">${topic.blocks.length || 0} bloky</span>
                    <span class="pill">${topicMaxPoints} max bodu</span>
                </div>
                <div class="topic-card-progress">Postup: ${progressPercent}%</div>
                <div class="progress-small">
                    <div class="progress-small-fill" style="width: ${progressPercent}%; background: ${topic.accent};"></div>
                </div>
            </article>
        `;
    }).join('');

    elements.topicsGrid.querySelectorAll('[data-topic-id]').forEach(card => {
        card.addEventListener('click', () => openTopic(card.dataset.topicId));
    });
}

function renderOverview() {
    const finishedTasks = state.progress.completedSteps.length;
    const totalTasks = COURSE_DATA.topics.reduce((total, topic) => total + countTaskSteps(topic), 0);
    const finishedBlocks = Object.values(state.progress.blockCompletion).filter(Boolean).length;

    elements.progressOverview.innerHTML = `
        <div class="stat-item">
            <span class="stat-label">Dokoncene ukoly</span>
            <span class="stat-value">${finishedTasks}/${totalTasks}</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">Hotove bloky</span>
            <span class="stat-value">${finishedBlocks}</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">Aktivni tema</span>
            <span class="stat-value">${escapeHtml(getTopicById(state.progress.lastOpenedTopicId)?.title || 'Promenne')}</span>
        </div>
    `;
}

function renderTopic(topic) {
    const topicPoints = getTopicPoints(topic, state.progress);
    const topicMaxPoints = getTopicMaxPoints(topic);

    elements.topicTitle.textContent = topic.title;
    elements.topicDescription.textContent = topic.description;
    elements.topicPoints.textContent = topicPoints;
    elements.topicMaxPoints.textContent = topicMaxPoints;

    if (topic.blocks.length === 0) {
        elements.blocksContainer.innerHTML = `
            <div class="topic-coming-soon">
                <h3>Tohle tema teprve doplnime</h3>
                <p>Architektura aplikace uz s nim pocita, ale obsah pro nej zatim neni napsany.</p>
            </div>
        `;
        return;
    }

    elements.blocksContainer.innerHTML = topic.blocks.map(block => {
        const blockProgress = getBlockProgress(block, state.progress);
        const completed = isBlockCompleted(block, state.progress);
        const statusClass = completed ? 'completed' : blockProgress.completedCount > 0 ? 'started' : '';
        const statusText = completed ? 'Dokonceno' : blockProgress.completedCount > 0 ? 'Rozjeto' : 'Pripraveno';

        return `
            <article class="block-card ${completed ? 'completed' : ''}" data-block-id="${block.id}">
                <div class="block-header">
                    <div>
                        <div class="block-title">${escapeHtml(block.level)}</div>
                        <div class="block-name">${escapeHtml(block.title)}</div>
                    </div>
                    <span class="block-status ${statusClass}">${statusText}</span>
                </div>
                <div class="block-progress">${escapeHtml(block.description)}</div>
                <div class="progress-small">
                    <div class="progress-small-fill" style="width: ${blockProgress.percent}%;"></div>
                </div>
                <div class="block-meta">
                    <span>${blockProgress.completedCount}/${blockProgress.totalCount} kroku</span>
                    <span>${block.steps.filter(step => step.type === 'task').length} ukolu</span>
                </div>
            </article>
        `;
    }).join('');

    elements.blocksContainer.querySelectorAll('[data-block-id]').forEach(card => {
        card.addEventListener('click', () => openBlock(card.dataset.blockId));
    });
}

function renderStep() {
    const block = getCurrentBlock();
    if (!block) {
        showScreen(elements.topicScreen);
        return;
    }

    const step = block.steps[state.currentStepIndex];
    const stepNumber = state.currentStepIndex + 1;
    const isLastStep = stepNumber === block.steps.length;

    elements.stepTitle.textContent = step.title;
    elements.stepCounter.textContent = `${stepNumber}/${block.steps.length}`;
    elements.progressFill.style.width = `${Math.round((stepNumber / block.steps.length) * 100)}%`;
    elements.nextStepBtn.textContent = isLastStep ? 'Dokoncit blok' : 'Pokracovat →';

    if (step.type === 'theory') {
        elements.theoryContent.style.display = 'block';
        elements.taskContent.style.display = 'none';
        elements.theoryTitle.textContent = step.theoryTitle;
        elements.theoryText.textContent = step.theoryText;
        elements.codeExample.innerHTML = step.codeExample
            ? `<pre>${escapeHtml(step.codeExample)}</pre>`
            : '<div class="empty-code">Bez ukazky kodu</div>';
        elements.nextStepBtn.className = 'btn-action';
        elements.nextStepBtn.disabled = false;
        return;
    }

    elements.theoryContent.style.display = 'none';
    elements.taskContent.style.display = 'block';
    elements.taskTitle.textContent = step.taskTitle;
    elements.taskDescription.textContent = step.taskDescription;
    elements.nextStepBtn.className = 'btn-action disabled';
    elements.nextStepBtn.disabled = true;

    if (step.taskType === 'multipleChoice') {
        renderMultipleChoiceTask(step);
    } else {
        renderTextTask(step);
    }
}

function renderMultipleChoiceTask(step) {
    const optionMarkup = step.options.map((option, index) => `
        <label class="radio-option">
            <input type="radio" name="taskOption" value="${escapeHtml(option)}" ${index === 0 ? '' : ''}>
            <span>${escapeHtml(option)}</span>
        </label>
    `).join('');

    elements.taskInputArea.innerHTML = `
        <div class="radio-group">${optionMarkup}</div>
        <div class="task-actions">
            <button class="mini-button primary" id="checkAnswerBtn">Zkontrolovat</button>
            <button class="mini-button ghost" id="showHintBtn">Napoveda</button>
        </div>
        <div class="task-hint" id="taskHint"></div>
        <div class="task-result" id="taskResult"></div>
    `;

    document.getElementById('checkAnswerBtn').addEventListener('click', () => {
        const selectedOption = elements.taskInputArea.querySelector('input[name="taskOption"]:checked');
        if (!selectedOption) {
            showFeedback('Vyber jednu moznost, pak to muzeme zkontrolovat.', 'error');
            return;
        }

        validateTaskAnswer(step, selectedOption.value);
    });

    document.getElementById('showHintBtn').addEventListener('click', () => {
        const hintElement = document.getElementById('taskHint');
        hintElement.textContent = 'Napoveda: zkus si vsimnout uvozovek, desetinne tecky nebo slov True / False.';
    });
}

function renderTextTask(step) {
    elements.taskInputArea.innerHTML = `
        <input id="textAnswerInput" class="input-field" type="text" placeholder="${escapeHtml(step.placeholder || 'Napis odpoved')}" />
        <div class="task-actions">
            <button class="mini-button primary" id="checkAnswerBtn">Zkontrolovat</button>
            <button class="mini-button ghost" id="showHintBtn">Napoveda</button>
        </div>
        <div class="task-hint" id="taskHint"></div>
        <div class="task-result" id="taskResult"></div>
    `;

    const input = document.getElementById('textAnswerInput');
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            validateTaskAnswer(step, input.value);
        }
    });

    document.getElementById('checkAnswerBtn').addEventListener('click', () => {
        validateTaskAnswer(step, input.value);
    });

    document.getElementById('showHintBtn').addEventListener('click', () => {
        const hintElement = document.getElementById('taskHint');
        hintElement.textContent = 'Napoveda: odpoved pis presne. U nekterych uloh zalezi i na velikosti pismen.';
    });
}

function showFeedback(message, type) {
    const resultElement = document.getElementById('taskResult');
    if (!resultElement) {
        return;
    }

    resultElement.innerHTML = `<div class="feedback-message feedback-${type}">${escapeHtml(message)}</div>`;
}

function markStepCompleted(step) {
    if (!state.progress.completedSteps.includes(step.id)) {
        state.progress.completedSteps.push(step.id);
        state.progress.totalPoints += 10;
    }

    const block = getCurrentBlock();
    if (block && isBlockCompleted(block, state.progress)) {
        state.progress.blockCompletion[block.id] = true;
    }

    saveProgress(state.progress);
    renderHeaderStats();
    renderOverview();
}

function validateTaskAnswer(step, userAnswer) {
    const normalizedUserAnswer = normalizeAnswer(userAnswer);
    const normalizedCorrectAnswer = normalizeAnswer(step.correctAnswer);

    if (normalizedUserAnswer === normalizedCorrectAnswer) {
        markStepCompleted(step);
        showFeedback(step.successMessage, 'success');
        elements.nextStepBtn.disabled = false;
        elements.nextStepBtn.className = 'btn-action success';
        return;
    }

    showFeedback(step.errorMessage, 'error');
    elements.nextStepBtn.disabled = true;
    elements.nextStepBtn.className = 'btn-action disabled';
}

function openTopic(topicId) {
    state.currentTopicId = topicId;
    state.progress.lastOpenedTopicId = topicId;
    saveProgress(state.progress);
    renderTopic(getTopicById(topicId));
    showScreen(elements.topicScreen);
}

function openBlock(blockId) {
    state.currentBlockId = blockId;
    state.currentStepIndex = 0;
    renderStep();
    showScreen(elements.learningScreen);
}

function goToNextStep() {
    const block = getCurrentBlock();
    if (!block) {
        return;
    }

    if (state.currentStepIndex < block.steps.length - 1) {
        state.currentStepIndex += 1;
        renderStep();
        return;
    }

    renderTopic(getTopicById(state.currentTopicId));
    showScreen(elements.topicScreen);
}

function bindEvents() {
    elements.backFromTopic.addEventListener('click', () => {
        renderTopics();
        renderOverview();
        showScreen(elements.menuScreen);
    });

    elements.backFromLearning.addEventListener('click', () => {
        renderTopic(getTopicById(state.currentTopicId));
        showScreen(elements.topicScreen);
    });

    elements.nextStepBtn.addEventListener('click', () => {
        if (elements.nextStepBtn.disabled) {
            return;
        }

        goToNextStep();
    });
}

function initApp() {
    renderHeaderStats();
    renderTopics();
    renderOverview();
    bindEvents();
}

initApp();