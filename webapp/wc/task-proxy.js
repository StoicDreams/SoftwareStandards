/* Promote Task Proxy, the desktop app for a project's scripts, docs, secrets, and git, with a message chosen by the page's topic */
"use strict"
{
    const intro = 'Task Proxy is a desktop app from Stoic Dreams for Windows, Mac, and Linux. It keeps a project\'s docs, PowerShell scripts, variables, and git workflow in one window beside your editor, with secrets kept out of the repository.';
    const messages = {
        default: 'Put the steps your team repeats on the project\'s own pages, with the scripts that run them, so everyone follows the same steps.',
        automation: 'Automate the steps you repeat: keep each script on a project page beside the docs that explain it, and run it from there with the project\'s variables.',
        testing: 'Keep the commands that run your tests on a project page, so everyone on the team runs them the same way, with the same variables.',
        integrations: 'Review commits and run your git workflow from the same window as the project\'s scripts and docs.',
        learning: 'Put onboarding guides and runbooks inside the project, with runnable scripts, so new teammates learn the steps by running them.',
    };
    webui.define("app-task-proxy", {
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

<webui-link target="_blank" href="https://www.taskproxy.com/" class="theme-primary pa-3">

Try Task Proxy

</webui-link>

</webui-paper>

<webui-paper class="pa-2" elevation="10">

<webui-link target="_blank" href="https://www.taskproxy.com/getting-started" class="theme-secondary pa-3">

Get started with Task Proxy

</webui-link>

</webui-paper>

</webui-flex>

</webui-flex>

</webui-side-by-side>
`;
        }
    });
}
