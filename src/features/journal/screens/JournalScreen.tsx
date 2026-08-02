import React from 'react';
import {ImageBackground, Pressable, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {articles} from '../../../data/articles';
import {useStore} from '../../../store';
import {Header, Screen, styles as s} from '../../../ui/AppUI';

export default function JournalScreen() {
  const navigation = useNavigation<any>();
  const {favorites, toggleFavorite} = useStore();
  const sorted = [...articles].sort((a, b) => Number(favorites.includes(b.id)) - Number(favorites.includes(a.id)));

  return (
    <Screen>
      <Header eyebrow="THE STYLE TWIST" title="Journal" />
      {sorted.map((article, index) => (
        <Pressable key={article.id} onPress={() => navigation.navigate('Article', {id: article.id})} style={[s.articleCard, index === 0 && s.articleFeatured]}>
          <ImageBackground source={article.image} style={index === 0 ? s.articleHero : s.articleThumb} imageStyle={s.articleImage}>
            <View style={s.articleShade} />
            <View style={s.articleOverlay}>
              <Text style={s.articleLabel}>{index === 0 ? 'FEATURED' : article.label} · {article.minutes} min read</Text>
              <Text style={index === 0 ? s.articleHeroTitle : s.articleTitle}>{article.title}</Text>
            </View>
            <Pressable hitSlop={12} onPress={() => toggleFavorite(article.id)} style={s.heart}><Text style={favorites.includes(article.id) ? s.heartActive : s.heartText}>♥</Text></Pressable>
          </ImageBackground>
        </Pressable>
      ))}
    </Screen>
  );
}
