import React, {useState} from 'react';
import {Alert, Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, View} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {categories, Category} from '../../../data/clothing';
import {useStore} from '../../../store';
import {colors} from '../../../theme';
import {Button, Header, Screen, styles as s} from '../../../ui/AppUI';

export default function WardrobeScreen() {
  const {clothes, addClothing, deleteClothing} = useStore();
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const [adding, setAdding] = useState(false);
  const [category, setCategory] = useState<Category>('Tops');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [uri, setUri] = useState<string>();
  const visible = filter === 'All' ? clothes : clothes.filter(item => item.category === filter);

  const choosePhoto = async () => {
    const result = await launchImageLibrary({mediaType: 'photo', selectionLimit: 1});
    setUri(result.assets?.[0]?.uri);
  };

  const submit = () => {
    if (!uri || !name.trim() || !description.trim()) {
      return;
    }
    addClothing({category, name: name.trim(), description: description.trim(), image: {uri}});
    setAdding(false);
    setName('');
    setDescription('');
    setUri(undefined);
  };

  return (
    <Screen>
      <Header eyebrow="COLLECTION" title="My Wardrobe" action={<Pressable onPress={() => setAdding(true)} style={s.add}><Text style={s.addText}>＋</Text></Pressable>} />
      <View style={s.stats}>
        <View style={s.stat}><Text style={s.statValue}>{clothes.length}</Text><Text style={s.micro}>ITEMS</Text></View>
        <View style={s.stat}><Text style={[s.statValue, {color: colors.emerald}]}>{categories.length}</Text><Text style={s.micro}>CATEGORIES</Text></View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
        {(['All', ...categories] as const).map(value => <Pressable key={value} onPress={() => setFilter(value)} style={[s.chip, filter === value && s.chipActive]}><Text style={[s.chipText, filter === value && s.chipTextActive]}>{value}</Text></Pressable>)}
      </ScrollView>
      <View style={s.wardrobeGrid}>
        {visible.map(item => (
          <View key={item.id} style={s.clothingCard}>
            <Image source={item.image} style={s.clothingImage} />
            <View style={s.clothingCopy}>
              <Text style={s.micro}>{item.category.toUpperCase()}</Text>
              <Text numberOfLines={1} style={s.cardTitle}>{item.name}</Text>
              <Text numberOfLines={2} style={s.cardDescription}>{item.description}</Text>
              {item.custom && <Pressable onPress={() => Alert.alert('Delete item?', item.name, [{text: 'Cancel'}, {text: 'Delete', style: 'destructive', onPress: () => deleteClothing(item.id)}])} style={s.deleteSmall}><Text style={s.deleteText}>Delete</Text></Pressable>}
            </View>
          </View>
        ))}
      </View>
      <Modal transparent visible={adding} animationType="slide" onRequestClose={() => setAdding(false)}>
        <KeyboardAvoidingView style={s.modalShadeCenter} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={s.formSheet}>
            <View style={s.sheetHeader}><Text style={s.title}>Add Clothing</Text><Pressable onPress={() => setAdding(false)} style={s.close}><Text style={s.closeText}>×</Text></Pressable></View>
            <ScrollView>
              <Text style={s.inputLabel}>CATEGORY</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
                {categories.map(value => <Pressable key={value} onPress={() => setCategory(value)} style={[s.chip, category === value && s.chipActive]}><Text style={[s.chipText, category === value && s.chipTextActive]}>{value}</Text></Pressable>)}
              </ScrollView>
              <Text style={s.inputLabel}>ADD A PHOTO</Text>
              <Pressable onPress={choosePhoto} style={s.photoPicker}>{uri ? <Image source={{uri}} style={s.photoPreview} /> : <Text style={s.photoIcon}>▧＋</Text>}</Pressable>
              <Text style={s.inputLabel}>CLOTHING NAME</Text>
              <TextInput value={name} onChangeText={setName} placeholder="e.g. Navy Wool Blazer" placeholderTextColor={colors.muted} style={s.input} />
              <Text style={s.inputLabel}>SHORT DESCRIPTION</Text>
              <TextInput value={description} onChangeText={setDescription} placeholder="Fit, fabric and key details" placeholderTextColor={colors.muted} style={s.input} />
              <Button disabled={!uri || !name.trim() || !description.trim()} label="Add to Wardrobe" onPress={submit} />
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </Screen>
  );
}
