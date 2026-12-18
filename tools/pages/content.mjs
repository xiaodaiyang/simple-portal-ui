// simple-portal-ui — Inbox, Knowledge Base and Article pages
import { appPage, pageHeader, icon, badge, avatar, illustration } from '../lib.mjs';

/* ============================================================================
   INBOX
   ============================================================================ */
export function inboxPage() {
  const conversations = [
    {
      name: 'Jessica Smith', initials: 'JS', tone: 'blue', time: '9:42 AM', online: true, unread: true,
      preview: 'Hi! Could you check my order #ORD-7841?',
      messages: [
        ['them', 'Hi! I placed an order two days ago and wanted to check its status.', '9:36 AM'],
        ['me', 'Hi Jessica! Happy to help. Could you share your order number?', '9:38 AM'],
        ['them', 'Sure, it is #ORD-7841 — Men Grey Hoodie, size M.', '9:40 AM'],
        ['me', 'Thanks! Your parcel was handed to the courier this morning and should arrive tomorrow between 10 AM and 2 PM.', '9:41 AM'],
        ['them', 'Perfect, thank you so much for the quick reply!', '9:42 AM']
      ]
    },
    {
      name: 'Andrew Brown', initials: 'AB', tone: 'green', time: '8:15 AM',
      preview: 'Thanks, the refund came through today.',
      messages: [
        ['them', 'Hi, my order arrived with a damaged box.', '8:02 AM'],
        ['me', 'Sorry about that. We have issued a full replacement at no extra cost.', '8:09 AM'],
        ['them', 'Thanks, the refund came through today.', '8:15 AM']
      ]
    },
    {
      name: 'Kevin Miller', initials: 'KM', tone: 'purple', time: 'Yesterday', unread: true, online: true,
      preview: 'Do you restock the grey hoodie in size L?',
      messages: [
        ['them', 'Do you restock the grey hoodie in size L?', '4:10 PM'],
        ['me', 'Yes — new stock arrives next Monday. I can reserve one for you.', '4:16 PM'],
        ['them', 'That would be great, please do.', '4:18 PM']
      ]
    },
    {
      name: 'Sophia Davis', initials: 'SD', tone: 'cyan', time: 'Yesterday', online: true,
      preview: 'Loved the packaging! Left a 5-star review.',
      messages: [
        ['them', 'Loved the packaging! Left a 5-star review.', '2:40 PM'],
        ['me', 'Thank you so much — we will pass this on to the packing team.', '2:45 PM']
      ]
    },
    {
      name: 'Olivia Martinez', initials: 'OM', tone: 'yellow', time: 'Mon', unread: true,
      preview: 'I need to update my shipping address.',
      messages: [
        ['them', 'I need to update my shipping address.', '11:05 AM'],
        ['me', 'Sure — please share the full new address and I will update the order.', '11:09 AM'],
        ['them', '42 King Street, Apt 5, Toronto, ON M5C 1A1.', '11:12 AM']
      ]
    },
    {
      name: 'Liam Anderson', initials: 'LA', tone: 'red', time: 'Sun',
      preview: 'When will my order be shipped?',
      messages: [
        ['them', 'When will my order be shipped?', '6:22 PM'],
        ['me', 'It ships today — you will receive the tracking link by email this evening.', '6:30 PM']
      ]
    }
  ];

  const threadTemplate = (conv, i) => `<template id="thread-${i + 1}">
${conv.messages.map(([from, text, time]) => from === 'them'
    ? `            <div class="spui-msg">${avatar(conv.initials, { size: 32, tone: conv.tone })}<div><div class="spui-msg__bubble">${text}</div><div class="spui-msg__time">${time}</div></div></div>`
    : `            <div class="spui-msg spui-msg--out"><div><div class="spui-msg__bubble">${text}</div><div class="spui-msg__time">${time}</div></div></div>`).join('\n')}
          </template>`;

  const content = `${pageHeader('Inbox', {
    actions: `<button class="spui-btn spui-btn--md spui-btn--icon" type="button" data-spui-toast="New message draft opened">${icon('edit', { size: 20 })}<span>Compose</span></button>`
  })}
      <section class="spui-card spui-inbox">
        <aside class="spui-inbox__side">
          <div class="spui-inbox__side-head">
            <div class="spui-inbox__side-title">
              <h2>Messages <span class="spui-badge" style="margin-left:8px">3 new</span></h2>
              <button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" aria-label="More options" data-spui-toast="Message settings are up to date" data-spui-toast-type="neutral">${icon('more-horizontal', { size: 18 })}</button>
            </div>
            <label class="spui-search spui-w-100">${icon('search', { size: 20 })}<span class="spui-sr-only">Search messages</span><input type="search" placeholder="Search messages..." data-spui-inbox-search></label>
          </div>
          <div class="spui-inbox__list" role="listbox" aria-label="Conversations">
${conversations.map((c, i) => `            <button class="spui-mail-item${i === 0 ? ' is-active' : ''}" type="button" role="option" aria-selected="${i === 0}" data-thread="thread-${i + 1}" data-name="${c.name}" data-initials="${c.initials}" data-tone="${c.tone}"${c.online ? ' data-online' : ''}>
              ${avatar(c.initials, { size: 36, tone: c.tone })}
              <span class="spui-mail-item__body">
                <span class="spui-mail-item__top"><span class="spui-mail-item__name">${c.name}</span><span class="spui-mail-item__time">${c.time}</span></span>
                <span class="spui-mail-item__preview">${c.preview}</span>
              </span>
              ${c.unread ? '<span class="spui-mail-item__dot" aria-label="Unread"></span>' : ''}
            </button>`).join('\n')}
          </div>
        </aside>

        <div class="spui-inbox__chat">
          <header class="spui-inbox__chat-head">
            ${avatar('JS', { size: 40, tone: 'blue', cls: 'spui-inbox__avatar' })}
            <div>
              <div class="spui-inbox__chat-name">Jessica Smith</div>
              <div class="spui-inbox__status">Online</div>
            </div>
            <div class="spui-inbox__chat-actions">
              <button type="button" aria-label="Voice call" data-spui-toast="Calling Jessica Smith...">${icon('phone', { size: 20 })}</button>
              <button type="button" aria-label="Video call" data-spui-toast="Starting video call...">${icon('video', { size: 20 })}</button>
              <button type="button" aria-label="More actions" data-spui-toast="Conversation archived" data-spui-toast-type="neutral">${icon('more-vertical', { size: 20 })}</button>
            </div>
          </header>
          <div class="spui-inbox__messages" id="inboxMessages">
${conversations[0].messages.map(([from, text, time]) => from === 'them'
    ? `            <div class="spui-msg">${avatar('JS', { size: 32, tone: 'blue' })}<div><div class="spui-msg__bubble">${text}</div><div class="spui-msg__time">${time}</div></div></div>`
    : `            <div class="spui-msg spui-msg--out"><div><div class="spui-msg__bubble">${text}</div><div class="spui-msg__time">${time}</div></div></div>`).join('\n')}
          </div>
          <form class="spui-inbox__composer" data-spui-composer>
            <button class="spui-btn spui-btn--ghost spui-btn--md spui-btn--icon-only" type="button" aria-label="Attach file" data-spui-toast="Attachment picker opened" data-spui-toast-type="neutral">${icon('paperclip', { size: 20 })}</button>
            <label class="spui-sr-only" for="inboxComposer">Write a message</label>
            <input class="spui-input" id="inboxComposer" type="text" placeholder="Write a message..." autocomplete="off">
            <button class="spui-btn spui-btn--md spui-btn--icon" type="submit">${icon('send', { size: 18 })}<span>Send</span></button>
          </form>
        </div>
      </section>
      ${conversations.map(threadTemplate).join('\n      ')}`;
  return appPage({ title: 'Inbox', active: 'inbox', content });
}

/* ============================================================================
   KNOWLEDGE BASE
   ============================================================================ */
export function knowledgeBasePage() {
  const cats = [
    { title: 'Getting Started', art: 'pages', links: ['Introduction', 'Create your account', 'Set up your store', 'Add your first product'] },
    { title: 'Account & Billing', art: 'users', links: ['Manage your profile', 'Change your plan', 'Download invoices', 'Payment methods'] },
    { title: 'Payments', art: 'credit-card', links: ['Accepted payment methods', 'Payout schedule', 'Refunds & disputes', 'Tax settings'] },
    { title: 'Analytics', art: 'statistics', links: ['Sales reports', 'Customer insights', 'Traffic sources', 'Export your data'] }
  ];
  const content = `${pageHeader('Knowledge Base')}
      <label class="spui-search spui-search--lg spui-w-100" style="margin-bottom:30px">
        ${icon('search', { size: 22 })}<span class="spui-sr-only">Search the knowledge base</span>
        <input type="search" placeholder="Search articles, guides and FAQs...">
      </label>
      <div class="spui-kb-grid" style="margin-top:0">
${cats.map((c) => `        <article class="spui-kb-card">
          <div class="spui-kb-card__art">${illustration(c.art, { size: 140 })}</div>
          <h2 class="spui-kb-card__title">${c.title}</h2>
          <div class="spui-kb-card__list">
${c.links.map((l) => `            <a href="article.html">${l}</a>`).join('\n')}
          </div>
          <a class="spui-kb-card__more" href="article.html">See all articles ${icon('arrow-right', { size: 16 })}</a>
        </article>`).join('\n')}
      </div>
      <div class="spui-help-grid">
        <article class="spui-help-card">
          <h2 class="spui-help-card__title">Can't find what you're looking for?</h2>
          <p class="spui-help-card__text">Browse the most popular guides written by our support team, from setting up your store to growing your first hundred customers.</p>
          <a class="spui-btn spui-btn--link" href="article.html">Browse popular guides ${icon('arrow-right', { size: 16 })}</a>
        </article>
        <article class="spui-help-card">
          <h2 class="spui-help-card__title">Talk to a human</h2>
          <p class="spui-help-card__text">Our support team is available 24/7. Tell us what you're trying to do and we'll point you in the right direction.</p>
          <a class="spui-btn spui-btn--link" href="inbox.html">Contact support ${icon('arrow-right', { size: 16 })}</a>
        </article>
      </div>
      <div class="spui-cta-band">
        <h2 class="spui-cta-band__title">Still Need Help?</h2>
        <p class="spui-cta-band__text">Get in touch with us — we usually reply within a few minutes.</p>
        <a class="spui-btn spui-btn--md spui-btn--icon" href="inbox.html">${icon('message', { size: 20 })}<span>Contact Support</span></a>
      </div>`;
  return appPage({ title: 'Knowledge Base', active: 'knowledge', content });
}

/* ============================================================================
   ARTICLE
   ============================================================================ */
export function articlePage() {
  const content = `${pageHeader('Getting Started', {
    back: { label: 'Back', href: 'knowledge-base.html' }
  })}
      <div class="spui-article-layout">
        <aside class="spui-article-side" aria-label="Article navigation">
          <div class="spui-article-side__title">Getting Started</div>
          <a class="is-active" href="#introduction">Introduction</a>
          <a href="#create-account">Create your account</a>
          <a href="#set-up-store">Set up your store</a>
          <a href="#add-product">Add your first product</a>
          <a href="#accept-payments">Accept payments</a>
          <a href="#launch">Launch your store</a>
        </aside>

        <div class="spui-article-main">
          <label class="spui-search spui-w-100">${icon('search', { size: 20 })}<span class="spui-sr-only">Search articles</span><input type="search" placeholder="Search in Getting Started..."></label>

          <article class="spui-article">
            <h2 id="introduction">Introduction</h2>
            <p>Welcome to Simple Portal! This guide walks you through everything you need to launch your online store — from creating an account and adding your first product to accepting your first payment.</p>
            <p>You can follow each section in order, or jump straight to the topic you need using the navigation on the left.</p>
            <div class="spui-note">
              ${icon('info', { size: 22 })}
              <div><strong>Before you start:</strong> you will need a valid email address, a business or personal bank account, and at least one product ready to sell.</div>
            </div>

            <h2 id="create-account" style="margin-top:28px">Create your account</h2>
            <p>Setting up an account takes less than two minutes. Follow these three steps:</p>
            <div class="spui-steps-list">
              <div class="spui-steps-list__item"><span class="spui-steps-list__num">1</span><div><strong class="spui-text-heading">Choose a plan</strong><br>Start with the 14-day free trial. You can upgrade or downgrade at any time.</div></div>
              <div class="spui-steps-list__item"><span class="spui-steps-list__num">2</span><div><strong class="spui-text-heading">Verify your email</strong><br>Click the confirmation link we send you to activate your account.</div></div>
              <div class="spui-steps-list__item"><span class="spui-steps-list__num">3</span><div><strong class="spui-text-heading">Complete your profile</strong><br>Add your store name, logo and contact details so customers can reach you.</div></div>
            </div>
            <p>All billing plans are renewed automatically at the end of each billing period. You can cancel any time from <a href="settings-notifications.html">Global Settings</a>.</p>
            <hr style="margin:24px 0">
            <p>Upgrade to a paid service to unlock custom domains, advanced reports and unlimited products. Site has a trial period of 14 days that begins the moment you publish your store.</p>

            <h2 id="add-product" style="margin-top:8px">Next steps</h2>
            <div class="spui-tabs" role="tablist" data-spui-tabs="#articlePanels">
              <button class="spui-tab" type="button" role="tab" aria-selected="true" data-spui-tab data-spui-target="products">Products</button>
              <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="payments">Payments</button>
              <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="shipping">Shipping</button>
              <button class="spui-tab" type="button" role="tab" aria-selected="false" data-spui-tab data-spui-target="taxes">Taxes</button>
            </div>
            <div id="articlePanels" style="margin-top:18px">
              <div data-spui-panel="products"><p>Add products with photos, prices, variants and inventory counts. Organize them into categories so customers can browse your catalog with ease.</p></div>
              <div data-spui-panel="payments" hidden><p>Connect a payment provider to accept cards, wallets and local payment methods. Payouts are transferred to your bank account every week.</p></div>
              <div data-spui-panel="shipping" hidden><p>Create shipping zones and rates, or offer free shipping above a minimum order value to increase average order value.</p></div>
              <div data-spui-panel="taxes" hidden><p>Set tax rates per region. Prices can be displayed inclusive or exclusive of tax depending on your local regulations.</p></div>
            </div>

            <hr style="margin:24px 0">
            <h2 style="margin-bottom:4px">Was this article helpful?</h2>
            <div class="spui-article__actions">
              <button class="spui-btn spui-btn--white spui-btn--sm spui-btn--icon" type="button" data-spui-toast="Thanks for your feedback!">${icon('thumbs-up', { size: 18 })}<span>Yes, thanks</span></button>
              <button class="spui-btn spui-btn--white spui-btn--sm spui-btn--icon" type="button" data-spui-toast="Thanks — we'll improve this article.">${icon('thumbs-down', { size: 18 })}<span>Not really</span></button>
            </div>
            <p class="spui-article__meta">50 people found this article helpful</p>
          </article>

          <div class="spui-article__related">
            <article class="spui-help-card">
              <h2 class="spui-help-card__title">Upgrade to paid services</h2>
              <p class="spui-help-card__text">Unlock custom domains, advanced analytics and unlimited products with a paid plan.</p>
              <a class="spui-btn spui-btn--link" href="pricing.html">Compare plans ${icon('arrow-right', { size: 16 })}</a>
            </article>
            <article class="spui-help-card">
              <h2 class="spui-help-card__title">Site has a trial period</h2>
              <p class="spui-help-card__text">Learn what happens when your free trial ends and how to keep your store online.</p>
              <a class="spui-btn spui-btn--link" href="knowledge-base.html">Read the guide ${icon('arrow-right', { size: 16 })}</a>
            </article>
          </div>
        </div>
      </div>`;
  return appPage({ title: 'Getting Started · Knowledge Base', active: 'knowledge', content });
}
