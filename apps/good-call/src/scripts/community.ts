// The community page: the filter that checks a post before it can be sent and, where a
// server is set (data-api), the conversations. With no server nothing leaves the page.
//
// Everything other people wrote is put on the page as text, never as HTML.

import { checkPost, type FilterResult } from '../lib/post-filter';
import { toast } from './toast';

interface Post {
  id: string;
  alias: string;
  text: string;
  at: string;
  mine: boolean;
  status: 'live' | 'waiting' | 'declined';
  /** The rule it broke, for its writer, when declined. */
  rule?: string;
  appealed?: boolean;
  replies?: Post[];
}

const root = document.querySelector<HTMLElement>('[data-community]');
const form = root?.querySelector<HTMLFormElement>('[data-post-form]');

if (root && form) {
  const api = root.dataset.api;
  const space = root.dataset.community!;
  const box = form.querySelector<HTMLTextAreaElement>('[data-post-text]')!;
  const problems = form.querySelector<HTMLElement>('[data-post-problems]')!;
  const help = form.querySelector<HTMLElement>('[data-post-help]')!;
  const result = form.querySelector<HTMLElement>('[data-post-result]')!;
  const send = form.querySelector<HTMLButtonElement>('[data-post-send]')!;

  function show(target: HTMLElement, checked: FilterResult) {
    target.replaceChildren();
    if (checked.ok) return;
    const list = document.createElement('ul');
    for (const problem of checked.problems) {
      const item = document.createElement('li');
      if (problem.found) {
        const mark = document.createElement('b');
        mark.textContent = `“${problem.found}” `;
        item.append(mark);
      }
      item.append(problem.message);
      list.append(item);
    }
    target.append(list);
  }

  let tried = false;
  let timer = 0;
  box.addEventListener('input', () => {
    result.textContent = '';
    window.clearTimeout(timer);
    // After the first try, the list keeps up as things are put right.
    timer = window.setTimeout(() => {
      const checked = checkPost(box.value);
      help.hidden = !checked.needsHelp;
      if (tried) show(problems, checked);
    }, 400);
  });

  // ---------------------------------------------------------- with a server

  const KEY = 'gc-community';
  let token: string | null = null;
  try {
    token = localStorage.getItem(KEY);
  } catch {
    // Storage blocked: a new made-up name each visit.
  }

  async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
    const response = await fetch(`${api}/v1/community${path}`, {
      method,
      headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (response.status === 401 && token) {
      // The made-up name has gone from the server: start again as someone new.
      token = null;
      try {
        localStorage.removeItem(KEY);
      } catch {}
    }
    if (!response.ok) throw Object.assign(new Error('failed'), { status: response.status, body: await response.json().catch(() => ({})) });
    return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
  }
  async function member() {
    if (token) return;
    const made = await call<{ token: string }>('POST', '/members', { adult: true });
    token = made.token;
    root!.querySelector<HTMLElement>('[data-community-leave]')!.hidden = false;
    try {
      localStorage.setItem(KEY, token);
    } catch {}
  }

  const list = root.querySelector<HTMLElement>('[data-posts]');
  const status = root.querySelector<HTMLElement>('[data-community-status]');
  const more = root.querySelector<HTMLButtonElement>('[data-posts-more]');
  const dialog = root.querySelector<HTMLDialogElement>('[data-report-dialog]');
  let reporting: string | null = null;

  const ago = (iso: string) => {
    const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (minutes < 24 * 60) return `${Math.round(minutes / 60)} h ago`;
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  };
  const textButton = (label: string, act: () => void) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'textbtn';
    button.textContent = label;
    button.addEventListener('click', act);
    return button;
  };

  function card(post: Post, reply = false): HTMLElement {
    const item = document.createElement('li');
    item.className = reply ? 'post reply' : 'post';
    const head = document.createElement('p');
    head.className = 'post-head';
    const name = document.createElement('b');
    name.textContent = post.mine ? `${post.alias} (you)` : post.alias;
    const when = document.createElement('small');
    when.textContent = post.status === 'waiting' ? 'Waiting for a person to read it' : post.status === 'declined' ? 'Not posted' : ago(post.at);
    head.append(name, when);
    const words = document.createElement('p');
    words.className = 'post-text';
    words.textContent = post.text;
    const actions = document.createElement('div');
    actions.className = 'post-actions';
    item.append(head, words, actions);
    if (post.status === 'declined') {
      const why = document.createElement('p');
      why.className = 'post-why';
      why.textContent = `The rule it broke: ${post.rule}.${post.appealed ? ' Someone has looked at it twice.' : ''}`;
      item.insertBefore(why, actions);
      if (!post.appealed) {
        actions.append(
          textButton('Ask for another look', async () => {
            try {
              await call('POST', `/posts/${post.id}/appeal`);
              toast('Sent.', 'Someone will read it again.');
              await load();
            } catch {
              toast("That didn't send. Try again in a moment.", '', '!');
            }
          }),
        );
      }
    }

    if (!reply && post.status === 'live') {
      actions.append(
        textButton('Reply', () => {
          if (item.querySelector('.reply-form')) return;
          item.insertBefore(replyForm(post.id), actions.nextSibling);
          item.querySelector<HTMLTextAreaElement>('.reply-form textarea')!.focus();
        }),
      );
    }
    if (post.mine) {
      actions.append(
        textButton('Delete', async () => {
          if (!window.confirm('Delete this for good?')) return;
          try {
            await call('DELETE', `/posts/${post.id}`);
            item.remove();
            toast('Deleted.');
          } catch {
            toast("That didn't work. Try again in a moment.", '', '!');
          }
        }),
      );
    } else if (dialog) {
      actions.append(
        textButton('Report', () => {
          reporting = post.id;
          dialog.returnValue = '';
          dialog.showModal();
        }),
      );
    }
    if (post.replies?.length) {
      const replies = document.createElement('ul');
      replies.append(...post.replies.map((r) => card(r, true)));
      item.append(replies);
    }
    return item;
  }

  function replyForm(parentId: string): HTMLElement {
    const wrap = document.createElement('form');
    wrap.className = 'post-form reply-form';
    const area = document.createElement('textarea');
    area.rows = 3;
    area.setAttribute('aria-label', 'Your reply');
    const said = document.createElement('div');
    said.className = 'post-problems';
    said.setAttribute('aria-live', 'polite');
    const button = document.createElement('button');
    button.className = 'btn';
    button.textContent = 'Send for checking';
    wrap.append(area, said, button);
    wrap.addEventListener('submit', async (event) => {
      event.preventDefault();
      const checked = checkPost(area.value);
      show(said, checked);
      if (!checked.ok) return;
      if (await publish(area.value, button, said, parentId)) wrap.remove();
    });
    return wrap;
  }

  async function publish(text: string, button: HTMLButtonElement, said: HTMLElement, parentId?: string): Promise<boolean> {
    button.disabled = true;
    try {
      await member();
      await call('POST', `/${space}/posts`, { text, parentId });
      toast('Sent.', 'A person will read it before it appears.');
      await load();
      return true;
    } catch (error) {
      const { status: code, body } = error as { status?: number; body?: { problems?: FilterResult['problems'] } };
      if (code === 422 && body?.problems) show(said, { ok: false, needsHelp: false, problems: body.problems });
      else said.textContent =
        code === 429
          ? 'You have sent a lot in a short time. Take a break and try again later.'
          : code === 403
            ? 'You can no longer post here, because posts broke the rules. You can still read, and delete what you wrote.'
            : "That didn't send. Your words are still here, so try again in a moment.";
      return false;
    } finally {
      button.disabled = false;
    }
  }

  let next: string | null = null;
  async function load(older = false) {
    if (!api || !list || !status) return;
    try {
      const page = await call<{ posts: Post[]; next: string | null }>('GET', `/${space}/posts${older && next ? `?before=${encodeURIComponent(next)}` : ''}`);
      if (!older) list.replaceChildren();
      list.append(...page.posts.map((post) => card(post)));
      next = page.next;
      if (more) more.hidden = !next;
      status.textContent = list.children.length ? '' : 'Nothing here yet. You could be the first.';
    } catch {
      status.textContent = "The conversations can't be loaded just now. Try again in a moment.";
    }
  }
  more?.addEventListener('click', () => load(true));

  dialog?.addEventListener('close', async () => {
    if (dialog.returnValue !== 'send' || !reporting) return;
    const reason = dialog.querySelector<HTMLInputElement>('input[name="reason"]:checked')!.value;
    try {
      await member();
      await call('POST', `/posts/${reporting}/report`, { reason });
      toast('Thank you.', 'It is hidden until a person has looked at it.');
      await load();
    } catch {
      toast("That didn't send. Try again in a moment.", '', '!');
    }
    reporting = null;
  });

  const leave = root.querySelector<HTMLButtonElement>('[data-community-leave]');
  if (leave) {
    leave.hidden = !token;
    leave.addEventListener('click', async () => {
      if (!window.confirm('Delete your made-up name and everything you have posted? This cannot be undone.')) return;
      try {
        await call('DELETE', '/members/me');
        token = null;
        try {
          localStorage.removeItem(KEY);
        } catch {}
        leave.hidden = true;
        toast('Everything you posted is gone.');
        await load();
      } catch {
        toast("That didn't work. Try again in a moment.", '', '!');
      }
    });
  }

  // ---------------------------------------------------------- the form

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    tried = true;
    const checked = checkPost(box.value);
    show(problems, checked);
    help.hidden = !checked.needsHelp;
    result.textContent = '';
    if (!checked.ok) {
      box.focus();
      return;
    }
    if (!api) {
      result.textContent = 'The filter found nothing to change. When the community opens, a person would read this next.';
      return;
    }
    if (await publish(box.value, send, problems)) {
      box.value = '';
      tried = false;
    }
  });

  void load();
}
