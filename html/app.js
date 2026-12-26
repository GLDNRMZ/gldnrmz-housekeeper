'use strict';

const { $, $content, esc, btn, bind, act, hide, isOpen, openMini, row } = createMini({
    name: 'gldnrmz-housekeeper',
    icons: {
        broom: 'M16 11h-1V3c0-1.100-.900-2-2-2h-2c-1.100 0-2 .900-2 2v8H8c-2.760 0-5 2.240-5 5v7h18v-7c0-2.760-2.240-5-5-5zm3 10h-2v-3c0-.550-.450-1-1-1s-1 .450-1 1v3h-2v-3c0-.550-.450-1-1-1s-1 .450-1 1v3H9v-3c0-.550-.450-1-1-1s-1 .450-1 1v3H5v-5c0-1.650 1.350-3 3-3h8c1.650 0 3 1.350 3 3v5z',
    },
});

let T = {};
let route = null;   // { done, total, next }
let asking = false;

function render() {
    $('title').textContent = T.title;
    $('subtitle').textContent = T.sub;
    $content.innerHTML = `
        ${route ? `
        <div class="state">
            <b>${esc(T.progress)}</b>
            <span>${esc(T.next)}</span>
            <div class="houses">${Array.from({ length: route.total }, (_, i) => `<i class="${i < route.done ? 'done' : i === route.done ? 'current' : ''}"></i>`).join('')}</div>
        </div>` : ''}
        <div class="rows">
            ${route ? '' : row('start', 'broom', T.start, T.startDesc, { hotkey: '1' })}
            ${row('collect', 'money', T.collect, T.collectDesc, { hotkey: route ? '1' : '2', attrs: T.canCollect ? '' : 'disabled' })}
            ${route ? row('ask', 'close', T.quit, '', { hotkey: '2' }) : ''}
        </div>`;
    bind($content, actions);

    $('foot').hidden = !asking;
    $('foot').innerHTML = asking ? `<span class="ask">${esc(T.quitTitle)}</span><p>${esc(T.quitBody)}</p><span class="grow"></span>${btn('cancel', T.stay)}${btn('quit', T.quit, '', 'danger')}` : '';
    bind($('foot'), actions);
}

const actions = {
    start: () => act('start'),
    collect: () => act('collect'),
    quit: () => act('quit'),
    ask: () => { asking = true; render(); },
    cancel: () => { asking = false; render(); },
};

window.addEventListener('message', ({ data: msg }) => {
    if (msg.action === 'open') {
        T = msg.text;
        route = msg.route ?? null;
        asking = false;
        render();
        openMini();
    } else if (msg.action === 'hide' && isOpen()) {
        hide(false);
    }
});
