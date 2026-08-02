import React, {useState} from 'react';
import {Alert, Image, Pressable, ScrollView, Share, Text, TextInput, View} from 'react-native';
import {Header, Screen, styles as s} from '../../../ui/AppUI';
import {useStore} from '../../../store';
import {colors} from '../../../theme';

export default function SavedScreen() {
  const {saved, savedOutfits, deleteAdvice, deleteSavedOutfit} = useStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | 'Looks' | 'Advice'>('All');
  const query = search.toLowerCase();
  const filteredOutfits = savedOutfits.filter(item => item.items.some(piece => `${piece.category} ${piece.name} ${piece.description}`.toLowerCase().includes(query)));
  const filteredAdvice = saved.filter(item => `${item.question} ${item.answer}`.toLowerCase().includes(query));
  const empty = category === 'All' ? filteredOutfits.length === 0 && filteredAdvice.length === 0 : category === 'Looks' ? filteredOutfits.length === 0 : filteredAdvice.length === 0;

  return (
    <Screen>
      <Header eyebrow="LIBRARY" title="Saved" action={<View style={s.count}><Text style={s.cardTitle}>◇ {savedOutfits.length + saved.length}</Text></View>} />
      <TextInput value={search} onChangeText={setSearch} placeholder="⌕  Search saved items..." placeholderTextColor={colors.muted} style={s.input} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
        {(['All', 'Looks', 'Advice'] as const).map(value => (
          <Pressable key={value} onPress={() => setCategory(value)} style={[s.chip, category === value && s.chipActive]}>
            <Text style={[s.chipText, category === value && s.chipTextActive]}>{value}</Text>
          </Pressable>
        ))}
      </ScrollView>
      {empty ? (
        <View style={s.empty}>
          <Text style={s.emptyIcon}>◇</Text>
          <Text style={s.cardTitle}>Nothing saved in this category</Text>
          <Text style={s.body}>Save looks from the first screen or save Marco’s answers in chat.</Text>
        </View>
      ) : (
        <>
          {(category === 'All' || category === 'Looks') && filteredOutfits.map(item => (
            <View key={item.id} style={s.adviceCard}>
              <View style={s.adviceMeta}><Text style={s.adviceTag}>SAVED LOOK</Text><Text style={s.micro}>{new Date(item.date).toLocaleDateString()}</Text></View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.savedPreviewRow}>
                {item.items.map(piece => <Image key={piece.id} source={piece.image} style={s.savedPreviewImage} />)}
              </ScrollView>
              <Text style={s.cardTitle}>{item.items.map(piece => piece.name).join(' · ')}</Text>
              <Text style={s.body}>{item.items.map(piece => piece.category).join(' · ')}{item.score ? ` · Score ${item.score}/100` : ''}</Text>
              <View style={s.adviceActions}>
                <Pressable onPress={() => Share.share({message: `Saved Look\n\n${item.items.map(piece => `${piece.category}: ${piece.name}`).join('\n')}${item.score ? `\n\nScore: ${item.score}/100` : ''}`})}><Text style={s.goldText}>Share Look ↗</Text></Pressable>
                <View style={s.row}>
                  <Pressable onPress={() => Alert.alert('Delete Look?', 'This saved outfit will be permanently removed.', [{text: 'Cancel'}, {text: 'Delete', style: 'destructive', onPress: () => deleteSavedOutfit(item.id)}])} style={[s.squareAction, s.squareDanger]}><Text style={s.deleteText}>⌫</Text></Pressable>
                </View>
              </View>
            </View>
          ))}
          {(category === 'All' || category === 'Advice') && filteredAdvice.map(item => (
            <View key={item.id} style={s.adviceCard}>
              <View style={s.adviceMeta}><Text style={s.adviceTag}>CHAT ADVICE</Text><Text style={s.micro}>{new Date(item.date).toLocaleDateString()}</Text></View>
              <Text style={s.cardTitle}>“{item.question}”</Text>
              <Text style={s.body}>{item.answer}</Text>
              <View style={s.adviceActions}>
                <Pressable onPress={() => Share.share({message: `${item.question}\n\n${item.answer}`})}><Text style={s.goldText}>Share Advice ↗</Text></Pressable>
                <View style={s.row}>
                  <Pressable onPress={() => Alert.alert('Delete Advice?', 'This saved answer will be permanently removed.', [{text: 'Cancel'}, {text: 'Delete', style: 'destructive', onPress: () => deleteAdvice(item.id)}])} style={[s.squareAction, s.squareDanger]}><Text style={s.deleteText}>⌫</Text></Pressable>
                </View>
              </View>
            </View>
          ))}
        </>
      )}
    </Screen>
  );
}
