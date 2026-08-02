import React from 'react';
import {ImageBackground, Pressable, ScrollView, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';
import {articles} from '../../../data/articles';
import {RootStackParamList} from '../../../navigation/types';
import {useStore} from '../../../store';
import {Button, styles as s} from '../../../ui/AppUI';
import {Share} from 'react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Article'>;

export default function ArticleScreen({route, navigation}: Props) {
  const article = articles.find(item => item.id === route.params.id) ?? articles[0];
  const {favorites, toggleFavorite} = useStore();
  const favorite = favorites.includes(article.id);

  return (
    <SafeAreaView edges={['top']} style={s.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground source={article.image} style={s.detailHero}>
          <View style={s.articleShade} />
          <Pressable onPress={() => navigation.goBack()} style={s.back}><Text style={s.text}>← Back</Text></Pressable>
          <Pressable onPress={() => toggleFavorite(article.id)} style={s.heart}><Text style={favorite ? s.heartActive : s.heartText}>♥</Text></Pressable>
        </ImageBackground>
        <View style={s.articleBody}>
          <Text style={s.articleLabel}>{article.label} · {article.minutes} MIN READ</Text>
          <Text style={s.articleDetailTitle}>{article.title}</Text>
          {article.body.split('\n\n').map((paragraph, index) => <Text key={index} style={index === 0 ? s.articleLead : s.articleParagraph}>{paragraph}</Text>)}
          <View style={s.articleButtons}>
            <View style={s.flex}><Button secondary={!favorite} label={favorite ? '♥ Favorited' : '♡ Favorite'} onPress={() => toggleFavorite(article.id)} /></View>
            <View style={s.flex}><Button secondary label="↗ Share" onPress={() => Share.share({message: `${article.title}\n\n${article.body}`})} /></View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
