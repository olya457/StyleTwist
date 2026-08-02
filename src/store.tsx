import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {ImageSourcePropType} from 'react-native';
import {articles} from './data/articles';
import {Clothing, initialClothes} from './data/clothing';

export type SavedAdvice = {id: string; question: string; answer: string; date: string};
export type SavedOutfit = {id: string; date: string; items: Clothing[]; score?: number};
export type QuizAttempt = {id: string; date: string; score: number; duration: number};

type Store = {
  hydrated: boolean;
  clothes: Clothing[];
  saved: SavedAdvice[];
  savedOutfits: SavedOutfit[];
  favorites: string[];
  attempts: QuizAttempt[];
  onboardingDone: boolean;
  addClothing: (value: Omit<Clothing, 'id' | 'custom'>) => void;
  deleteClothing: (id: string) => void;
  saveAdvice: (question: string, answer: string) => void;
  deleteAdvice: (id: string) => void;
  saveOutfit: (items: Clothing[], score?: number) => void;
  deleteSavedOutfit: (id: string) => void;
  toggleFavorite: (id: string) => void;
  addAttempt: (score: number, duration: number) => void;
  clearAttempts: () => void;
  finishOnboarding: () => void;
};

const Context = createContext<Store | null>(null);
const key = '@style_twist_state_v1';
const validFavoriteIds = new Set(articles.map(article => article.id));

function normalizeFavorites(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return [...new Set(value.filter((item): item is string => typeof item === 'string' && validFavoriteIds.has(item)))];
}

export function StoreProvider({children}: {children: React.ReactNode}) {
  const [hydrated, setHydrated] = useState(false);
  const [clothes, setClothes] = useState(initialClothes);
  const [saved, setSaved] = useState<SavedAdvice[]>([]);
  const [savedOutfits, setSavedOutfits] = useState<SavedOutfit[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [onboardingDone, setOnboardingDone] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(key).then(value => {
      if (value) {
        const parsed = JSON.parse(value) as {
          clothes?: Array<Omit<Clothing, 'image'> & {uri?: string}>;
          saved?: SavedAdvice[];
          savedOutfits?: SavedOutfit[];
          favorites?: string[];
          attempts?: QuizAttempt[];
          onboardingDone?: boolean;
        };
        if (parsed.clothes) {
          const custom = parsed.clothes.filter(item => item.custom && item.uri).map(item => ({
            ...item,
            image: {uri: item.uri as string} as ImageSourcePropType,
          }));
          setClothes([...initialClothes, ...custom]);
        }
        setSaved(parsed.saved ?? []);
        setSavedOutfits(parsed.savedOutfits ?? []);
        setFavorites(normalizeFavorites(parsed.favorites));
        setAttempts(parsed.attempts ?? []);
        setOnboardingDone(parsed.onboardingDone ?? false);
      }
    }).finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    const customClothes = clothes.filter(item => item.custom).map(item => ({
      ...item,
      image: undefined,
      uri: typeof item.image === 'object' && 'uri' in item.image ? item.image.uri : undefined,
    }));
    AsyncStorage.setItem(key, JSON.stringify({clothes: customClothes, saved, savedOutfits, favorites, attempts, onboardingDone}));
  }, [attempts, clothes, favorites, hydrated, onboardingDone, saved, savedOutfits]);

  const value = useMemo<Store>(() => ({
    hydrated,
    clothes,
    saved,
    savedOutfits,
    favorites,
    attempts,
    onboardingDone,
    addClothing: item => setClothes(current => [...current, {...item, id: `custom-${Date.now()}`, custom: true}]),
    deleteClothing: id => setClothes(current => current.filter(item => item.id !== id || !item.custom)),
    saveAdvice: (question, answer) => setSaved(current => current.some(item => item.question === question && item.answer === answer) ? current : [{id: `${Date.now()}`, question, answer, date: new Date().toISOString()}, ...current]),
    deleteAdvice: id => setSaved(current => current.filter(item => item.id !== id)),
    saveOutfit: (items, score) => setSavedOutfits(current => {
      const ids = items.map(item => item.id).sort().join('|');
      return current.some(outfit => outfit.items.map(item => item.id).sort().join('|') === ids)
        ? current
        : [{id: `${Date.now()}`, date: new Date().toISOString(), items, score}, ...current];
    }),
    deleteSavedOutfit: id => setSavedOutfits(current => current.filter(item => item.id !== id)),
    toggleFavorite: id => setFavorites(current => {
      const normalized = normalizeFavorites(current);
      return normalized.includes(id) ? normalized.filter(favoriteId => favoriteId !== id) : [id, ...normalized];
    }),
    addAttempt: (score, duration) => setAttempts(current => [{id: `${Date.now()}`, date: new Date().toISOString(), score, duration}, ...current]),
    clearAttempts: () => setAttempts([]),
    finishOnboarding: () => setOnboardingDone(true),
  }), [attempts, clothes, favorites, hydrated, onboardingDone, saved, savedOutfits]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useStore = () => {
  const value = useContext(Context);
  if (!value) {
    throw new Error('StoreProvider is missing');
  }
  return value;
};
