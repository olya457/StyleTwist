import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {ImageSourcePropType} from 'react-native';
import {Clothing, initialClothes} from './data';

export type SavedAdvice = {id: string; question: string; answer: string; date: string};
export type QuizAttempt = {id: string; date: string; score: number; duration: number};

type Store = {
  hydrated: boolean;
  clothes: Clothing[];
  saved: SavedAdvice[];
  favorites: string[];
  attempts: QuizAttempt[];
  onboardingDone: boolean;
  addClothing: (value: Omit<Clothing, 'id' | 'custom'>) => void;
  deleteClothing: (id: string) => void;
  saveAdvice: (question: string, answer: string) => void;
  deleteAdvice: (id: string) => void;
  toggleFavorite: (id: string) => void;
  addAttempt: (score: number, duration: number) => void;
  finishOnboarding: () => void;
};

const Context = createContext<Store | null>(null);
const key = '@style_twist_state_v1';

export function StoreProvider({children}: {children: React.ReactNode}) {
  const [hydrated, setHydrated] = useState(false);
  const [clothes, setClothes] = useState(initialClothes);
  const [saved, setSaved] = useState<SavedAdvice[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [onboardingDone, setOnboardingDone] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(key).then(value => {
      if (value) {
        const parsed = JSON.parse(value) as {
          clothes?: Array<Omit<Clothing, 'image'> & {uri?: string}>;
          saved?: SavedAdvice[];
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
        setFavorites(parsed.favorites ?? []);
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
    AsyncStorage.setItem(key, JSON.stringify({clothes: customClothes, saved, favorites, attempts, onboardingDone}));
  }, [attempts, clothes, favorites, hydrated, onboardingDone, saved]);

  const value = useMemo<Store>(() => ({
    hydrated,
    clothes,
    saved,
    favorites,
    attempts,
    onboardingDone,
    addClothing: item => setClothes(current => [...current, {...item, id: `custom-${Date.now()}`, custom: true}]),
    deleteClothing: id => setClothes(current => current.filter(item => item.id !== id || !item.custom)),
    saveAdvice: (question, answer) => setSaved(current => current.some(item => item.question === question && item.answer === answer) ? current : [{id: `${Date.now()}`, question, answer, date: new Date().toISOString()}, ...current]),
    deleteAdvice: id => setSaved(current => current.filter(item => item.id !== id)),
    toggleFavorite: id => setFavorites(current => current.includes(id) ? current.filter(value => value !== id) : [id, ...current]),
    addAttempt: (score, duration) => setAttempts(current => [{id: `${Date.now()}`, date: new Date().toISOString(), score, duration}, ...current]),
    finishOnboarding: () => setOnboardingDone(true),
  }), [attempts, clothes, favorites, hydrated, onboardingDone, saved]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useStore = () => {
  const value = useContext(Context);
  if (!value) {
    throw new Error('StoreProvider is missing');
  }
  return value;
};
