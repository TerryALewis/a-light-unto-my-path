// API Configuration
const API_BASE_URL = 'https://api.scripture.api.bible/v1';
let API_KEY = ''; // Will be set by user

// Bible data cache
let bibleTranslations = [];
let currentBible = null;
let bibleBooks = [];

// DOM Elements
let app, translationSelect, bookSelect, chapterSelect, verseSelect;
let referenceInput, readButton, scriptureDisplay;
let apiKeyInput, saveKeyButton, apiKeySection;

// Initialize the app
export function initializeApp() {
  createAppStructure();
  bindEventListeners();
  loadApiKey();

  if (API_KEY) {
    loadTranslations();
  }
}

// Create the main app structure
function createAppStructure() {
  app = document.getElementById('app');

  app.innerHTML = `
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <!-- Header -->
      <header class="text-center mb-12 relative pt-16">
        <!-- Oil Lamp SVG Icon - positioned in upper left corner -->
        <div class="absolute -top-4 left-4 md:top-0 md:left-8">
          <svg class="w-16 h-16 md:w-24 md:h-24 text-golden-600" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <!-- Lamp body -->
            <ellipse cx="50" cy="60" rx="30" ry="18" fill="currentColor"/>
            <!-- Lamp spout -->
            <path d="M20 60 Q15 58 10 55 Q8 53 10 51 Q12 49 15 50 Q20 52 20 55 Z" fill="currentColor"/>
            <!-- Wick flame -->
            <path d="M12 50 Q10 45 12 40 Q14 35 16 40 Q18 45 16 50 Q14 52 12 50 Z" fill="#ff6b35" opacity="0.8"/>
            <!-- Inner flame -->
            <path d="M13 48 Q12 44 13 41 Q14 38 15 41 Q16 44 15 48 Q14 49 13 48 Z" fill="#ffd700"/>
            <!-- Handle -->
            <path d="M80 60 Q90 55 95 60 Q90 65 80 60" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <!-- Base -->
            <ellipse cx="50" cy="78" rx="25" ry="8" fill="currentColor" opacity="0.7"/>
            <!-- Decorative band -->
            <ellipse cx="50" cy="65" rx="28" ry="3" fill="none" stroke="#b45309" stroke-width="1" opacity="0.6"/>
          </svg>
        </div>
        
        <div>
          <h1 class="text-4xl md:text-5xl font-bold text-golden-800 mb-4">
            A Light Unto My Path
          </h1>
          <p class="text-golden-700 text-lg italic">
            "Thy word is a lamp unto my feet, and a light unto my path." - Psalm 119:105
          </p>
        </div>
      </header>

      <!-- API Key Section -->
      <div id="api-key-section" class="card p-6 mb-8">
        <h2 class="text-2xl font-semibold text-golden-800 mb-4">Setup</h2>
        <div class="flex gap-4">
          <input 
            id="api-key-input" 
            type="password" 
            placeholder="Enter your API.Bible key..." 
            class="input-field flex-1"
          />
          <button id="save-key-btn" class="btn-primary">
            Save Key
          </button>
        </div>
        <p class="text-sm text-golden-600 mt-2">
          Get your free API key from <a href="https://scripture.api.bible" target="_blank" class="underline">scripture.api.bible</a>
        </p>
      </div>

      <!-- Bible Selection -->
      <div class="card p-6 mb-8">
        <h2 class="text-2xl font-semibold text-golden-800 mb-4">Select Translation</h2>
        <select id="translation-select" class="select-field" disabled>
          <option value="">Choose a Bible translation...</option>
        </select>
      </div>

      <!-- Navigation Section -->
      <div class="grid md:grid-cols-2 gap-8 mb-8">
        <!-- Dropdown Navigation -->
        <div class="card p-6">
          <h2 class="text-2xl font-semibold text-golden-800 mb-4">Browse Scripture</h2>
          <div class="space-y-4">
            <div>
              <label class="block text-golden-700 mb-2">Book</label>
              <select id="book-select" class="select-field" disabled>
                <option value="">Select a book...</option>
              </select>
            </div>
            <div>
              <label class="block text-golden-700 mb-2">Chapter</label>
              <select id="chapter-select" class="select-field" disabled>
                <option value="">Select a chapter...</option>
              </select>
            </div>
            <div>
              <label class="block text-golden-700 mb-2">Verse (optional)</label>
              <select id="verse-select" class="select-field" disabled>
                <option value="">Entire chapter</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Direct Input Navigation -->
        <div class="card p-6">
          <h2 class="text-2xl font-semibold text-golden-800 mb-4">Quick Reference</h2>
          <div class="space-y-4">
            <div>
              <label class="block text-golden-700 mb-2">Bible Reference</label>
              <input 
                id="reference-input" 
                type="text" 
                placeholder="e.g., John 3:16, Matthew 24, Genesis 1:1-10" 
                class="input-field" 
                disabled 
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Read Button -->
      <div class="text-center mb-8">
        <button id="read-button" class="btn-primary text-lg px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
          Read Scripture
        </button>
      </div>

      <!-- Scripture Display -->
      <div id="scripture-display" class="card p-6 hidden">
        <div id="scripture-content" class="prose prose-golden max-w-none">
          <!-- Scripture will be displayed here -->
        </div>
      </div>

      <!-- Loading Indicator -->
      <div id="loading" class="text-center hidden">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-golden-600"></div>
        <p class="text-golden-700 mt-2">Loading...</p>
      </div>
    </div>
  `;

  // Get DOM element references
  translationSelect = document.getElementById('translation-select');
  bookSelect = document.getElementById('book-select');
  chapterSelect = document.getElementById('chapter-select');
  verseSelect = document.getElementById('verse-select');
  referenceInput = document.getElementById('reference-input');
  readButton = document.getElementById('read-button');
  scriptureDisplay = document.getElementById('scripture-display');
  apiKeyInput = document.getElementById('api-key-input');
  saveKeyButton = document.getElementById('save-key-btn');
  apiKeySection = document.getElementById('api-key-section');
}

// Bind event listeners
function bindEventListeners() {
  saveKeyButton.addEventListener('click', saveApiKey);
  translationSelect.addEventListener('change', onTranslationChange);
  bookSelect.addEventListener('change', onBookChange);
  chapterSelect.addEventListener('change', onChapterChange);
  readButton.addEventListener('click', readScripture);

  // Clear selections when typing in reference input
  referenceInput.addEventListener('input', clearSelections);

  // Handle Enter key press in reference input
  referenceInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault(); // Prevent form submission
      readScripture();
    }
  });
}

// API Key Management
function loadApiKey() {
  const savedKey = localStorage.getItem('bible-api-key');
  if (savedKey) {
    API_KEY = savedKey;
    apiKeyInput.value = savedKey;
    hideApiKeySection();
  }
}

function saveApiKey() {
  const key = apiKeyInput.value.trim();
  if (key) {
    API_KEY = key;
    localStorage.setItem('bible-api-key', key);
    hideApiKeySection();
    loadTranslations();
  }
}

function hideApiKeySection() {
  apiKeySection.style.display = 'none';
}

// API Functions
async function makeApiRequest(endpoint) {
  if (!API_KEY) {
    throw new Error('API key not set');
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'api-key': API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return await response.json();
}

// Load available Bible translations
async function loadTranslations() {
  try {
    showLoading(true);
    const data = await makeApiRequest('/bibles');
    // Filter to only include English translations
    bibleTranslations = data.data.filter(
      (bible) =>
        bible.language.id === 'eng' ||
        bible.language.name.toLowerCase().includes('english')
    );

    // Populate translation select
    translationSelect.innerHTML =
      '<option value="">Choose a Bible translation...</option>';
    bibleTranslations.forEach((bible) => {
      const option = document.createElement('option');
      option.value = bible.id;
      option.textContent = bible.name;
      translationSelect.appendChild(option);
    });

    translationSelect.disabled = false;

    // Auto-select King James Version if available
    const kjv = bibleTranslations.find(
      (bible) =>
        bible.name.toLowerCase().includes('king james') ||
        bible.abbreviation?.toLowerCase() === 'kjv'
    );

    if (kjv) {
      translationSelect.value = kjv.id;
      // Trigger the change event to load books
      onTranslationChange();
    }

    showLoading(false);
  } catch (error) {
    console.error('Error loading translations:', error);
    showError('Failed to load Bible translations. Please check your API key.');
    showLoading(false);
  }
}

// Handle translation selection
async function onTranslationChange() {
  const selectedBibleId = translationSelect.value;
  if (!selectedBibleId) return;

  currentBible = bibleTranslations.find((b) => b.id === selectedBibleId);
  await loadBooks();
}

// Load books for selected Bible
async function loadBooks() {
  try {
    showLoading(true);
    const data = await makeApiRequest(`/bibles/${currentBible.id}/books`);
    bibleBooks = data.data;

    // Populate book select
    bookSelect.innerHTML = '<option value="">Select a book...</option>';
    bibleBooks.forEach((book) => {
      const option = document.createElement('option');
      option.value = book.id;
      option.textContent = book.name;
      bookSelect.appendChild(option);
    });

    enableControls();
    showLoading(false);
  } catch (error) {
    console.error('Error loading books:', error);
    showError('Failed to load Bible books.');
    showLoading(false);
  }
}

// Handle book selection
async function onBookChange() {
  const selectedBookId = bookSelect.value;
  if (!selectedBookId) return;

  await loadChapters(selectedBookId);
}

// Load chapters for selected book
async function loadChapters(bookId) {
  try {
    showLoading(true);
    const data = await makeApiRequest(
      `/bibles/${currentBible.id}/books/${bookId}/chapters`
    );
    const chapters = data.data;

    // Populate chapter select
    chapterSelect.innerHTML = '<option value="">Select a chapter...</option>';
    chapters.forEach((chapter) => {
      const option = document.createElement('option');
      option.value = chapter.id;
      option.textContent = chapter.number;
      chapterSelect.appendChild(option);
    });

    chapterSelect.disabled = false;
    showLoading(false);
  } catch (error) {
    console.error('Error loading chapters:', error);
    showError('Failed to load chapters.');
    showLoading(false);
  }
}

// Handle chapter selection
async function onChapterChange() {
  const selectedChapterId = chapterSelect.value;
  if (!selectedChapterId) return;

  await loadVerses(selectedChapterId);
}

// Load verses for selected chapter
async function loadVerses(chapterId) {
  try {
    showLoading(true);
    const data = await makeApiRequest(
      `/bibles/${currentBible.id}/chapters/${chapterId}/verses`
    );
    const verses = data.data;

    // Populate verse select
    verseSelect.innerHTML = '<option value="">Entire chapter</option>';
    verses.forEach((verse) => {
      const option = document.createElement('option');
      option.value = verse.id;
      option.textContent = verse.number;
      verseSelect.appendChild(option);
    });

    verseSelect.disabled = false;
    showLoading(false);
  } catch (error) {
    console.error('Error loading verses:', error);
    showError('Failed to load verses.');
    showLoading(false);
  }
}

// Parse Bible reference input (e.g., "John 3:16", "Matthew 24", "Genesis 1:1-10")
function parseReference(reference) {
  const cleaned = reference.trim();

  // Regular expression to match various reference formats
  // Captures: Book name, Chapter, optional start verse, optional end verse
  const referenceRegex =
    /^(\d?\s*[A-Za-z]+(?:\s+[A-Za-z]+)*)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/;
  const match = cleaned.match(referenceRegex);

  if (!match) {
    return null;
  }

  return {
    book: match[1].trim(),
    chapter: parseInt(match[2]),
    startVerse: match[3] ? parseInt(match[3]) : null,
    endVerse: match[4] ? parseInt(match[4]) : null,
  };
}

// Find book by name or abbreviation
function findBookByName(bookName) {
  const searchName = bookName.toLowerCase();
  return bibleBooks.find((book) => {
    return (
      book.name.toLowerCase().includes(searchName) ||
      book.abbreviation?.toLowerCase() === searchName ||
      book.name.toLowerCase().startsWith(searchName)
    );
  });
}

// Read scripture
async function readScripture() {
  try {
    showLoading(true);

    let passage = '';
    let referenceTitle = '';

    // Check if using dropdown selection
    if (bookSelect.value && chapterSelect.value) {
      if (verseSelect.value) {
        // Specific verse
        const data = await makeApiRequest(
          `/bibles/${currentBible.id}/verses/${verseSelect.value}`
        );
        passage = data.data.content;
        referenceTitle = data.data.reference;
      } else {
        // Entire chapter
        const data = await makeApiRequest(
          `/bibles/${currentBible.id}/chapters/${chapterSelect.value}`
        );
        passage = data.data.content;
        referenceTitle = data.data.reference;
      }
    }
    // Check if using reference input
    else if (referenceInput.value.trim()) {
      const parsedRef = parseReference(referenceInput.value);

      if (!parsedRef) {
        showError(
          'Invalid reference format. Use formats like: John 3:16, Matthew 24, or Genesis 1:1-10'
        );
        showLoading(false);
        return;
      }

      // Find book by name
      const book = findBookByName(parsedRef.book);

      if (!book) {
        showError('Book not found. Please check the spelling.');
        showLoading(false);
        return;
      }

      // Handle different reference types
      if (parsedRef.startVerse && parsedRef.endVerse) {
        // Verse range (e.g., Genesis 1:1-10)
        const verses = [];
        for (let v = parsedRef.startVerse; v <= parsedRef.endVerse; v++) {
          const verseId = `${book.id}.${parsedRef.chapter}.${v}`;
          try {
            const data = await makeApiRequest(
              `/bibles/${currentBible.id}/verses/${verseId}`
            );
            verses.push(data.data.content);
          } catch (error) {
            console.warn(`Failed to load verse ${v}:`, error);
          }
        }
        // Join verses with line breaks for better readability
        passage = verses.join('<br><br>');
        referenceTitle = `${parsedRef.book} ${parsedRef.chapter}:${parsedRef.startVerse}-${parsedRef.endVerse}`;
      } else if (parsedRef.startVerse) {
        // Single verse (e.g., John 3:16)
        const verseId = `${book.id}.${parsedRef.chapter}.${parsedRef.startVerse}`;
        const data = await makeApiRequest(
          `/bibles/${currentBible.id}/verses/${verseId}`
        );
        passage = data.data.content;
        referenceTitle = data.data.reference;
      } else {
        // Entire chapter (e.g., Matthew 24)
        const chapterId = `${book.id}.${parsedRef.chapter}`;
        const data = await makeApiRequest(
          `/bibles/${currentBible.id}/chapters/${chapterId}`
        );
        passage = data.data.content;
        referenceTitle = data.data.reference;
      }
    } else {
      showError(
        'Please select scripture using the dropdowns or enter a reference.'
      );
      showLoading(false);
      return;
    }

    displayScripture(passage, referenceTitle);
    showLoading(false);
  } catch (error) {
    console.error('Error reading scripture:', error);
    showError('Failed to load scripture. Please check your selection.');
    showLoading(false);
  }
}

// Display scripture content
function displayScripture(content, referenceTitle = '') {
  const scriptureContent = document.getElementById('scripture-content');

  let displayHTML = '';
  if (referenceTitle) {
    displayHTML += `<h3 class="text-2xl font-semibold text-golden-800 mb-4">${referenceTitle}</h3>`;
  }

  // First, add line breaks before verse numbers and style them
  let styledContent = content
    // Add line breaks before verse spans (API.Bible format)
    .replace(/(<span[^>]*class="[^"]*v[^"]*"[^>]*>\d+<\/span>)/g, '<br>$1 ')
    // Add line breaks before superscript verse numbers
    .replace(/(<sup>\d+<\/sup>)/g, '<br>$1 ')
    // Add line breaks before standalone verse numbers at word boundaries
    .replace(/(\s)(\d+)(\s+[A-Z])/g, '$1<br>$2 $3')
    // Remove any leading <br> from the beginning
    .replace(/^<br>/, '');

  // Then style verse numbers to match title color
  styledContent = styledContent
    .replace(
      /(<span[^>]*class="[^"]*v[^"]*"[^>]*>)(\d+)(<\/span>)/g,
      '$1<span class="scripture-verse-number">$2</span>$3'
    )
    .replace(
      /(<sup[^>]*>)(\d+)(<\/sup>)/g,
      '$1<span class="scripture-verse-number">$2</span>$3'
    )
    .replace(
      /((?:^|<br>)\d+)(?=\s[A-Z])/g,
      '<span class="scripture-verse-number">$1</span>'
    );

  displayHTML += styledContent;

  scriptureContent.innerHTML = displayHTML;
  scriptureDisplay.classList.remove('hidden');

  // Scroll to scripture display
  scriptureDisplay.scrollIntoView({ behavior: 'smooth' });
}

// Utility functions
function enableControls() {
  bookSelect.disabled = false;
  referenceInput.disabled = false;
  readButton.disabled = false;
}

function clearSelections() {
  bookSelect.value = '';
  chapterSelect.innerHTML = '<option value="">Select a chapter...</option>';
  chapterSelect.disabled = true;
  verseSelect.innerHTML = '<option value="">Entire chapter</option>';
  verseSelect.disabled = true;
}

function showLoading(show) {
  const loading = document.getElementById('loading');
  if (show) {
    loading.classList.remove('hidden');
  } else {
    loading.classList.add('hidden');
  }
}

function showError(message) {
  // Create a temporary error message
  const errorDiv = document.createElement('div');
  errorDiv.className =
    'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
  errorDiv.textContent = message;
  document.body.appendChild(errorDiv);

  // Remove after 5 seconds
  setTimeout(() => {
    document.body.removeChild(errorDiv);
  }, 5000);
}
