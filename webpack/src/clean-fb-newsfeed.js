/**
 * Clean Facebook Newsfeed
 * A userscript to declutter your Facebook experience
 * @author Aung Myo Kyaw
 * @license MIT
 */

'use strict';

/**
 * Selector configurations for elements to hide
 * @type {Object.<string, string>}
 */
const SELECTORS = {
  FEED: 'div[role=feed]',
  FEED_ALT: 'div[aria-posinset]',
  STORIES: 'div[aria-label=Stories]',
  MESSENGER: 'div[aria-label=Messenger]',
  VIDEO_CHAT: "div[aria-label='video chats that people can join']",
  CREATE_POST: "div[aria-label='Create a post']",
  ARTICLE: 'div[role=article]'
};

/**
 * Error message patterns to detect and replace
 * @type {RegExp}
 */
const ERROR_PATTERN = /something went wrong/gi;

/**
 * Placeholder content for error states
 * @type {string}
 */
const ERROR_PLACEHOLDER = `<div style="display: flex; align-items: center; justify-content: center; height: 15em;">
  <div style="color: white; font-size: 3em;">&#10052;</div>
</div>`;

/**
 * Hides the Facebook newsfeed by clearing its content
 * @returns {void}
 */
function hideFeed() {
  const feeds = [];
  const queryList = [
    SELECTORS.FEED,
    SELECTORS.FEED_ALT
  ];

  queryList.forEach((selector) => {
    try {
      const elements = document.querySelectorAll(selector);
      feeds.push(...elements);
    } catch (error) {
      // Selector failed, continue with other selectors
      console.debug('Selector query failed:', selector, error.message);
    }
  });

  feeds.forEach((feed) => {
    if (feed) {
      feed.innerHTML = '';
    }
  });
}

/**
 * Hides the Stories section
 * @returns {void}
 */
function hideStories() {
  const stories = document.querySelectorAll(SELECTORS.STORIES);
  stories.forEach((story) => {
    if (story) {
      story.style.display = 'none';
    }
  });
}

/**
 * Hides Messenger panels (keeps last one visible but transparent)
 * @returns {void}
 */
function hideMessenger() {
  const messengers = document.querySelectorAll(SELECTORS.MESSENGER);
  // Hide all except the last one (keep one accessible)
  messengers.forEach((messenger, index) => {
    if (messenger && index < messengers.length - 1) {
      messenger.style.opacity = '0';
    }
  });
}

/**
 * Hides video chat rooms
 * @returns {void}
 */
function hideVideoChatRoom() {
  const chatrooms = document.querySelectorAll(SELECTORS.VIDEO_CHAT);
  chatrooms.forEach((chatroom) => {
    if (chatroom) {
      chatroom.style.display = 'none';
    }
  });
}

/**
 * Hides the Create Post section
 * @returns {void}
 */
function hideCreatePost() {
  const postCreateRooms = document.querySelectorAll(SELECTORS.CREATE_POST);
  postCreateRooms.forEach((postCreateRoom) => {
    if (postCreateRoom) {
      postCreateRoom.style.display = 'none';
    }
  });
}

/**
 * Replaces error state articles with a placeholder
 * @returns {void}
 */
function handleHiddenPostErrors() {
  const articles = document.querySelectorAll(SELECTORS.ARTICLE);
  articles.forEach((article) => {
    const articleText = article.innerText || '';
    if (ERROR_PATTERN.test(articleText)) {
      article.style.display = 'block';
      article.innerHTML = ERROR_PLACEHOLDER;
    }
  });
}

/**
 * Main function to apply all hiding rules
 * @returns {void}
 */
function applyHidingRules() {
  hideFeed();
  handleHiddenPostErrors();
  hideStories();
  hideMessenger();
  hideVideoChatRoom();
  hideCreatePost();
}

/**
 * Initializes the MutationObserver to watch for DOM changes
 * @returns {void}
 */
function initObserver() {
  const targetNode = document.querySelector('body');

  if (!targetNode) {
    console.error('Clean FB Newsfeed: Could not find body element');
    return;
  }

  const config = {
    attributes: true,
    childList: true,
    subtree: true
  };

  const callback = (mutationList) => {
    // Run hiding rules on any mutation
    // Using requestAnimationFrame for performance
    requestAnimationFrame(applyHidingRules);
  };

  const observer = new MutationObserver(callback);
  observer.observe(targetNode, config);

  // Apply rules immediately on load
  applyHidingRules();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initObserver);
} else {
  initObserver();
}
