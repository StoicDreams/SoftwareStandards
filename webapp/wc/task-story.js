/* Promote Task Story, the task manager built around CASE, with a message chosen by the page's topic */
"use strict"
{
    const intro = 'Task Story is a task manager built around Continuous Agile Software Engineering, made by Erik Gassler, the author of the CASE book.';
    const messages = {
        default: 'Work moves one way: from a problem, to the solutions proposed for it, to the tasks that deliver the chosen one, and ends as a read-only story of what was done.',
        planning: 'Plan only what is about to be built: every piece of work starts as a problem, solutions are proposed for it, and tasks are added only to the solution the team chooses.',
        problem: 'Start from the problem, not the solution: every piece of work in Task Story begins as a problem, and solutions are proposed and chosen before any task is added.',
        collaboration: 'Problems and solutions are shared with your team. Whoever takes over a solution can return it to its owner when it is done or when they have questions.',
        iterations: 'Each solution moves through small steps, from Planned and In Progress to QA Ready, In Review, and Done, and every item shows the next step with the button that does it.',
        delivery: 'A problem is published as a story once every solution and task is Done or Cancelled, so the team keeps a record of what shipped and what was dropped.',
    };
    // A Task Story guide on the page's topic, useful without Task Story.
    const template = { name: 'Problem statement template', path: 'problem-statement-template' };
    const guides = {
        planning: template,
        problem: template,
        iterations: { name: 'Agile without sprints', path: 'agile-without-sprints' },
        delivery: { name: 'How to record rejected solutions', path: 'record-rejected-solutions' },
    };
    webui.define("app-task-story", {
        attr: ['topic'],
        attrChanged() {
            const t = this;
            if (t._rendered) t.render();
        },
        connected() {
            const t = this;
            t.render();
        },
        render() {
            const t = this;
            const message = messages[t.getAttribute('topic')] || messages.default;
            if (t._rendered === message) return;
            t._rendered = message;
            const guide = guides[t.getAttribute('topic')];
            const guideLink = guide ? `
<webui-paper class="pa-2" elevation="10">

<webui-link target="_blank" href="https://www.taskstory.com/guides/${guide.path}" class="theme-info pa-3">

Guide: ${guide.name}

</webui-link>

</webui-paper>
` : '';
            t.innerHTML = `
<webui-side-by-side>

<webui-flex column justify="center">

<webui-quote theme="info">

${intro}

${message}

</webui-quote>

</webui-flex>

<webui-flex column align="center" justify="center" class="ma-2">

<webui-flex gap="2" justify="center" wrap>

<webui-paper class="pa-2" elevation="10">

<webui-link target="_blank" href="https://www.taskstory.com/" class="theme-primary pa-3">

Try Task Story

</webui-link>

</webui-paper>

<webui-paper class="pa-2" elevation="10">

<webui-link target="_blank" href="https://www.taskstory.com/continuous-agile-software-engineering" class="theme-secondary pa-3">

How Task Story supports CASE

</webui-link>

</webui-paper>
${guideLink}
</webui-flex>

</webui-flex>

</webui-side-by-side>
`;
        }
    });
}
