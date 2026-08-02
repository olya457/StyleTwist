import React from 'react';
import {ImageBackground, Pressable, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {articles} from '../../../data/articles';
import {Header, Screen, styles as s} from '../../../ui/AppUI';

export default function JournalScreen() {
  const navigation = useNavigation<any>();

  return (
    <Screen>
      <Header eyebrow="THE STYLE TWIST" title="Journal" />
      {articles.map((article, index) => (
        <Pressable key={article.id} onPress={() => navigation.navigate('Article', {id: article.id})} style={[s.articleCard, index === 0 && s.articleFeatured]}>
          <ImageBackground source={article.image} style={index === 0 ? s.articleHero : s.articleThumb} imageStyle={s.articleImage}>
            <View style={s.articleShade} />
            <View style={s.articleOverlay}>
              <Text style={s.articleLabel}>{index === 0 ? 'FEATURED' : article.label} · {article.minutes} min read</Text>
              <Text style={index === 0 ? s.articleHeroTitle : s.articleTitle}>{article.title}</Text>
            </View>
          </ImageBackground>
        </Pressable>
      ))}
    </Screen>
  );
}
