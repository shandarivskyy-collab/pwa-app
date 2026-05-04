const STORAGE_KEY = 'pyquest-progress-v1';

function createDefaultProgress() {
    return {
        totalPoints: 0,
        completedSteps: [],
        blockCompletion: {},
        lastOpenedTopicId: 'variables'
    };
}

function loadProgress() {
    try {
        const rawProgress = localStorage.getItem(STORAGE_KEY);
        if (!rawProgress) {
            return createDefaultProgress();
        }

        const parsedProgress = JSON.parse(rawProgress);
        return {
            ...createDefaultProgress(),
            ...parsedProgress,
            completedSteps: Array.isArray(parsedProgress.completedSteps) ? parsedProgress.completedSteps : []
        };
    } catch (error) {
        console.warn('Nepodarilo se nacist progress:', error);
        return createDefaultProgress();
    }
}

function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function calculateLevel(points) {
    return Math.max(1, Math.floor(points / 40) + 1);
}

function countTaskSteps(topic) {
    return topic.blocks.reduce((total, block) => {
        return total + block.steps.filter(step => step.type === 'task').length;
    }, 0);
}

function getTopicMaxPoints(topic) {
    return countTaskSteps(topic) * 10;
}

function getTopicPoints(topic, progress) {
    return topic.blocks.reduce((total, block) => {
        return total + block.steps.reduce((blockTotal, step) => {
            if (step.type !== 'task') {
                return blockTotal;
            }

            return progress.completedSteps.includes(step.id) ? blockTotal + 10 : blockTotal;
        }, 0);
    }, 0);
}

function getBlockProgress(block, progress) {
    const completedCount = block.steps.filter(step => progress.completedSteps.includes(step.id)).length;
    return {
        completedCount,
        totalCount: block.steps.length,
        percent: block.steps.length === 0 ? 0 : Math.round((completedCount / block.steps.length) * 100)
    };
}

function isBlockCompleted(block, progress) {
    return block.steps.every(step => progress.completedSteps.includes(step.id) || step.type === 'theory');
}

function normalizeAnswer(answer) {
    return String(answer || '')
        .trim()
        .toLowerCase();
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}