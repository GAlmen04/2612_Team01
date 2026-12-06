const STORAGE_KEY = 'storedPalettes';
const SAVE_KEY = 'savedPalettes';
const DEFAULT_STATE = { mood: 'cozy', font: null, spacing: null};

let palettesPromise = fetch('data/palettes.json').then(response => response.json());

function getPalettes() 
{
  try
  {
    const isStored = localStorage.getItem(STORAGE_KEY);
    if (isStored === null) 
    {
      return { ...DEFAULT_STATE };
    }
    return JSON.parse(isStored);
  }
  catch { return { ...DEFAULT_STATE }; }
}

function setPalettes(input) 
{
  const newState = { ...getPalettes(), ...input };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  return newState;
}

function getSavedPalettes() 
{
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || [];} 
  catch { return [];}
}

function savePalettes(name) 
{
  const list = getSavedPalettes();
  list.push({ name, ...getPalettes() });
  localStorage.setItem(SAVE_KEY, JSON.stringify(list));
}

async function applyTheme()
{
  let data = await palettesPromise;
  const theme = getPalettes();

  const selectedMood = data.themes[theme.mood];
  const selectedFont = data.themes[theme.font] || selectedMood;
  const selectedSpacing = data.themes[theme.spacing] || selectedMood;

  const root = document.documentElement;

  root.style.setProperty('--primary', selectedMood.palette.primary);
  root.style.setProperty('--secondary', selectedMood.palette.secondary);
  root.style.setProperty('--background', selectedMood.palette.bg);
  root.style.setProperty('--accent', selectedMood.palette.accent);
  root.style.setProperty('--text', selectedMood.palette.text);
  root.style.setProperty('--font-display', selectedMood.typography.display);
  root.style.setProperty('--radius', selectedMood.radii);
  root.style.setProperty('--font-display', selectedFont.typography.display);
  root.style.setProperty('--font-body', selectedFont.typography.body);
  root.style.setProperty('--gap', selectedSpacing.gap);
}

applyTheme();