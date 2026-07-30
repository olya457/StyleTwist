import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Alert,
  Animated,
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';
import {launchImageLibrary} from 'react-native-image-picker';
import {answers, articles, categories, Category, Clothing, questions, quiz} from '../data';
import {colors} from '../theme';
import {useStore} from '../store';

export type RootParams = {
  Launch: undefined;
  Onboarding: undefined;
  Tabs: undefined;
  Article: {id: string};
  QuizPlay: undefined;
  QuizResult: {score: number; duration: number};
};

const titleFont = Platform.select({ios: 'Georgia', android: 'serif'});

function Button({label, onPress, disabled, compact, secondary}: {label: string; onPress: () => void; disabled?: boolean; compact?: boolean; secondary?: boolean}) {
  return (
    <Pressable disabled={disabled} onPress={onPress} style={({pressed}) => [
      s.button,
      compact && s.buttonCompact,
      secondary && s.buttonSecondary,
      disabled && s.buttonDisabled,
      pressed && !disabled && s.pressed,
    ]}>
      <Text style={[s.buttonText, secondary && s.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

function Header({eyebrow, title, action}: {eyebrow: string; title: string; action?: React.ReactNode}) {
  return (
    <View style={s.header}>
      <View>
        <Text style={s.eyebrow}>{eyebrow}</Text>
        <Text style={s.title}>{title}</Text>
      </View>
      {action}
    </View>
  );
}

function Screen({children, scroll = true}: {children: React.ReactNode; scroll?: boolean}) {
  return (
    <SafeAreaView edges={['top']} style={s.safe}>
      {scroll ? <ScrollView contentContainerStyle={s.screen} showsVerticalScrollIndicator={false}>{children}</ScrollView> : <View style={s.screenFlex}>{children}</View>}
    </SafeAreaView>
  );
}

function Mentor({text, accent = colors.gold, compact = false}: {text: string; accent?: string; compact?: boolean}) {
  return (
    <View style={[s.mentor, compact && s.mentorCompact, {borderColor: `${accent}55`}]}>
      <View style={[s.avatar, compact && s.avatarCompact, {borderColor: accent}]}>
        <Image source={require('../assets/иконки.png')} style={s.avatarImage} />
      </View>
      <View style={s.mentorCopy}>
        <Text style={[s.mentorName, compact && s.mentorNameCompact, {color: accent}]}>MARCO · FASHION MENTOR</Text>
        <Text style={[s.mentorText, compact && s.mentorTextCompact]}>{text}</Text>
      </View>
    </View>
  );
}

export function LaunchScreen({navigation}: NativeStackScreenProps<RootParams, 'Launch'>) {
  const {onboardingDone, hydrated} = useStore();
  const fade = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {toValue: 1, duration: 1100, useNativeDriver: true}),
      Animated.loop(Animated.sequence([
        Animated.timing(pulse, {toValue: 1.12, duration: 850, useNativeDriver: true}),
        Animated.timing(pulse, {toValue: 0.72, duration: 850, useNativeDriver: true}),
      ])),
    ]).start();
  }, [fade, pulse]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    const timeout = setTimeout(() => navigation.replace(onboardingDone ? 'Tabs' : 'Onboarding'), 4000);
    return () => clearTimeout(timeout);
  }, [hydrated, navigation, onboardingDone]);

  return (
    <View style={s.launch}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Animated.View style={[s.launchGlow, {transform: [{scale: pulse}]}]} />
      <Animated.View style={[s.launchLogoWrap, {opacity: fade}]}>
        <Image source={require('../assets/иконки.png')} style={s.launchLogo} />
        <Text style={s.brand}>STYLE TWIST</Text>
        <Text style={s.brandTag}>YOUR PERSONAL FASHION MENTOR</Text>
      </Animated.View>
      <View style={s.waveRow}>
        {[0.35, 0.7, 1, 0.55, 0.3].map((height, index) => (
          <Animated.View key={index} style={[s.wave, {height: 8 + height * 28, opacity: pulse}]} />
        ))}
      </View>
    </View>
  );
}

const onboarding = [
  {title: 'Meet Your Fashion Mentor', text: 'I’m Marco. I’ll help you dress with intention, confidence and effortless elegance.', image: require('../assets/Image (Fashion).png'), accent: colors.gold, icon: '♟'},
  {title: 'Build Complete Outfits', text: 'Choose every layer of your look. I’ll review proportion, color harmony and occasion suitability.', image: require('../assets/Business-1.png'), accent: colors.emerald, icon: '✦'},
  {title: 'Your Digital Wardrobe', text: 'Keep your collection organised, add your own pieces and use them instantly in the outfit builder.', image: require('../assets/Image (Fashion)-1.png'), accent: colors.gold, icon: '▦'},
  {title: 'Ask Anything About Style', text: 'Choose a question and I’ll give you practical advice. Save the answers you want to keep.', image: require('../assets/Image (Fashion)-2.png'), accent: colors.red, icon: '◌'},
  {title: 'Train Your Fashion Eye', text: 'Recognise silhouettes and style codes in a timed quiz. I’ll track your progress after every attempt.', image: require('../assets/Streetwear-1.png'), accent: colors.blue, icon: '☆'},
];

export function OnboardingScreen({navigation}: NativeStackScreenProps<RootParams, 'Onboarding'>) {
  const [page, setPage] = useState(0);
  const {height} = useWindowDimensions();
  const {finishOnboarding} = useStore();
  const item = onboarding[page];
  const compact = height < 750;
  const imageHeight = height * (compact ? 0.42 : 0.46);
  const finish = () => {
    finishOnboarding();
    navigation.replace('Tabs');
  };
  return (
    <SafeAreaView style={s.onboardingSafe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <ImageBackground source={item.image} style={[s.onboardingImage, {height: imageHeight}]} imageStyle={s.onboardingImageStyle}>
        <View style={s.onboardingShade} />
        <View style={s.onboardingTop}>
          <View style={s.dots}>{onboarding.map((_, index) => <View key={index} style={[s.dot, index === page && {backgroundColor: item.accent, width: 20}]} />)}</View>
          <Pressable onPress={finish} style={s.skip}><Text style={s.muted}>Skip</Text></Pressable>
        </View>
      </ImageBackground>
      <View style={[s.onboardingContent, compact && s.onboardingContentCompact]}>
        <View style={[s.featureIcon, compact && s.featureIconCompact, {backgroundColor: item.accent}]}>
          <Text style={[s.featureIconText, compact && s.featureIconTextCompact]}>{item.icon}</Text>
        </View>
        <Text numberOfLines={2} adjustsFontSizeToFit style={[s.onboardingTitle, compact && s.onboardingTitleCompact]}>{item.title}</Text>
        <Text numberOfLines={3} adjustsFontSizeToFit style={[s.body, compact && s.onboardingBodyCompact]}>{item.text}</Text>
        <Mentor compact={compact} text={page === 0 ? 'Ready to begin? Together, we’ll transform how you think about style — one outfit at a time.' : 'I’ll stay beside you with concise, honest guidance built around your choices.'} accent={item.accent} />
        <Button compact={compact} label={page === onboarding.length - 1 ? 'Enter Style Twist  →' : 'Continue  →'} onPress={() => page === onboarding.length - 1 ? finish() : setPage(page + 1)} />
      </View>
    </SafeAreaView>
  );
}

export function OutfitScreen() {
  const {clothes} = useStore();
  const [selected, setSelected] = useState<Partial<Record<Category, Clothing>>>({});
  const [picker, setPicker] = useState<Category | null>(null);
  const [analysing, setAnalysing] = useState(false);
  const [verdict, setVerdict] = useState(false);
  const complete = categories.every(category => selected[category]);
  const evaluate = () => {
    setAnalysing(true);
    setTimeout(() => {
      setAnalysing(false);
      setVerdict(true);
    }, 2200);
  };
  if (analysing) {
    return (
      <Screen scroll={false}>
        <View style={s.center}>
          <View style={s.analysisRing}><Image source={require('../assets/иконки.png')} style={s.analysisAvatar} /></View>
          <Text style={s.title}>Analysing Your Outfit…</Text>
          <Text style={s.body}>Marco is evaluating your look</Text>
          <Text style={s.loadingDots}>•  •  •</Text>
        </View>
      </Screen>
    );
  }
  if (verdict) {
    return (
      <Screen>
        <Header eyebrow="OUTFIT EVALUATION" title="Marco’s Verdict" />
        <View style={s.scoreCard}>
          <View style={s.score}><Text style={s.scoreValue}>84</Text><Text style={s.micro}>/ 100</Text></View>
          <View><Text style={s.cardTitle}>Excellent Foundation</Text><Text style={s.muted}>Balanced · Modern · Confident</Text></View>
        </View>
        <View style={s.metrics}>
          {['Style 86', 'Color 82', 'Layering 84', 'Balance 83'].map(value => <View key={value} style={s.metric}><Text style={s.cardTitle}>{value}</Text><View style={s.track}><View style={s.trackFill} /></View></View>)}
        </View>
        <Mentor text="The look feels intentional and well balanced. Your strongest move is the clean relationship between the top and shoes. For an even sharper result, repeat one texture or color from the outer layer in a small accessory." />
        <View style={s.tipCard}>
          <Text style={s.eyebrow}>WHAT WORKS</Text>
          <Text style={s.body}>The silhouette stays clean, the palette is controlled, and every layer has a clear purpose.</Text>
        </View>
        <Button label="Build Another Outfit" onPress={() => {setVerdict(false); setSelected({});}} />
      </Screen>
    );
  }
  return (
    <Screen>
      <Header eyebrow="STYLE STUDIO" title="Outfit Builder" />
      <Text style={s.body}>Fill all five slots, then let Marco review the complete look.</Text>
      <View style={s.progressRow}>{categories.map(category => <View key={category} style={[s.progress, selected[category] && s.progressActive]} />)}</View>
      <View style={s.outfitGrid}>
        {categories.map(category => {
          const item = selected[category];
          return (
            <Pressable key={category} onPress={() => setPicker(category)} style={[s.slot, item && s.slotFilled]}>
              {item ? <Image source={item.image} style={s.slotImage} /> : <Text style={s.slotIcon}>＋</Text>}
              <View style={s.slotCopy}>
                <Text style={s.micro}>{category.toUpperCase()}</Text>
                <Text numberOfLines={1} style={s.cardTitle}>{item?.name ?? `Add ${category}`}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      <Button disabled={!complete} label={complete ? '✦  Evaluate My Outfit' : `Complete All Slots (${Object.keys(selected).length}/5)`} onPress={evaluate} />
      <Modal transparent visible={picker !== null} animationType="slide" onRequestClose={() => setPicker(null)}>
        <Pressable style={s.modalShade} onPress={() => setPicker(null)}>
          <Pressable style={s.sheet} onPress={() => undefined}>
            <View style={s.sheetHandle} />
            <Text style={s.title}>Select {picker}</Text>
            <FlatList
              data={clothes.filter(item => item.category === picker)}
              numColumns={2}
              keyExtractor={item => item.id}
              contentContainerStyle={s.pickerList}
              renderItem={({item}) => (
                <Pressable style={s.pickerItem} onPress={() => {
                  if (picker) {
                    setSelected(current => ({...current, [picker]: item}));
                  }
                  setPicker(null);
                }}>
                  <Image source={item.image} style={s.pickerImage} />
                  <Text numberOfLines={2} style={s.cardTitle}>{item.name}</Text>
                </Pressable>
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}

export function WardrobeScreen() {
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
        <KeyboardAvoidingView style={s.modalShade} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={s.sheet}>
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

type ChatMessage = {id: string; type: 'user' | 'mentor'; text: string; question?: string};

export function ChatScreen() {
  const {saveAdvice, saved} = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {id: 'welcome', type: 'mentor', text: 'Welcome. Select a question below and I’ll share practical advice tailored to your style.'},
  ]);
  const [thinking, setThinking] = useState(false);
  const ask = (question: string) => {
    if (thinking) {
      return;
    }
    const variants = answers[question];
    const previous = messages.filter(item => item.question === question).length;
    const response = variants[previous % variants.length];
    setMessages(current => [...current, {id: `q-${Date.now()}`, type: 'user', text: question}]);
    setThinking(true);
    setTimeout(() => {
      setMessages(current => [...current, {id: `a-${Date.now()}`, type: 'mentor', text: response, question}]);
      setThinking(false);
    }, 850);
  };
  return (
    <SafeAreaView edges={['top']} style={s.safe}>
      <View style={s.chatHeader}>
        <View style={s.avatar}><Image source={require('../assets/иконки.png')} style={s.avatarImage} /></View>
        <View style={s.chatIdentity}><Text style={s.cardTitle}>Marco</Text><Text style={s.online}>Online · Fashion Mentor</Text></View>
        <Pressable onPress={() => setMessages([{id: `welcome-${Date.now()}`, type: 'mentor', text: 'Fresh start. What would you like to explore?'}])} style={s.clear}><Text style={s.muted}>Clear</Text></Pressable>
      </View>
      <ScrollView style={s.chatScroll} contentContainerStyle={s.chatMessages}>
        {messages.map(message => (
          <View key={message.id} style={[s.bubble, message.type === 'user' ? s.userBubble : s.mentorBubble]}>
            <Text style={s.bubbleText}>{message.text}</Text>
            {message.type === 'mentor' && message.question && (
              <View style={s.bubbleActions}>
                <Pressable onPress={() => saveAdvice(message.question as string, message.text)} style={s.miniAction}><Text style={saved.some(item => item.answer === message.text) ? s.savedText : s.muted}>{saved.some(item => item.answer === message.text) ? '✓ Saved' : '◇ Save'}</Text></Pressable>
                <Pressable onPress={() => Share.share({message: `${message.question}\n\n${message.text}`})} style={s.miniAction}><Text style={s.muted}>↗ Share</Text></Pressable>
              </View>
            )}
          </View>
        ))}
        {thinking && <View style={[s.bubble, s.mentorBubble]}><Text style={s.loadingDots}>•  •  •</Text></View>}
      </ScrollView>
      <View style={s.questionPanel}>
        <Text style={s.inputLabel}>ASK MARCO A QUESTION</Text>
        <ScrollView style={s.questionScroll} showsVerticalScrollIndicator={false}>
          {questions.map(question => <Pressable key={question} disabled={thinking} onPress={() => ask(question)} style={s.question}><Text style={s.questionText}>{question}</Text></Pressable>)}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

export function SavedScreen() {
  const {saved, deleteAdvice} = useStore();
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string>();
  const filtered = saved.filter(item => `${item.question} ${item.answer}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <Screen>
      <Header eyebrow="LIBRARY" title="Saved Advice" action={<View style={s.count}><Text style={s.cardTitle}>◇ {saved.length}</Text></View>} />
      <TextInput value={search} onChangeText={setSearch} placeholder="⌕  Search advice…" placeholderTextColor={colors.muted} style={s.input} />
      {filtered.length === 0 ? (
        <View style={s.empty}><Text style={s.emptyIcon}>◇</Text><Text style={s.cardTitle}>No saved advice yet</Text><Text style={s.body}>Save Marco’s answers in the chat and they’ll appear here.</Text></View>
      ) : filtered.map(item => (
        <View key={item.id} style={s.adviceCard}>
          <View style={s.adviceMeta}><Text style={s.adviceTag}>FASHION ADVICE</Text><Text style={s.micro}>{new Date(item.date).toLocaleDateString()}</Text></View>
          <Text style={s.cardTitle}>“{item.question}”</Text>
          <Text numberOfLines={expanded === item.id ? undefined : 4} style={s.body}>{item.answer}</Text>
          <View style={s.adviceActions}>
            <Pressable onPress={() => setExpanded(expanded === item.id ? undefined : item.id)}><Text style={s.goldText}>{expanded === item.id ? 'Read less ↑' : 'Read more ↓'}</Text></Pressable>
            <View style={s.row}>
              <Pressable onPress={() => Share.share({message: `${item.question}\n\n${item.answer}`})} style={s.squareAction}><Text style={s.muted}>↗</Text></Pressable>
              <Pressable onPress={() => Alert.alert('Delete Advice?', 'This saved advice will be permanently removed.', [{text: 'Cancel'}, {text: 'Delete', style: 'destructive', onPress: () => deleteAdvice(item.id)}])} style={[s.squareAction, s.squareDanger]}><Text style={s.deleteText}>⌫</Text></Pressable>
            </View>
          </View>
        </View>
      ))}
    </Screen>
  );
}

export function JournalScreen() {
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

export function ArticleScreen({route, navigation}: NativeStackScreenProps<RootParams, 'Article'>) {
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

export function QuizHomeScreen() {
  const navigation = useNavigation<any>();
  const {attempts} = useStore();
  const best = attempts.length ? Math.max(...attempts.map(item => item.score)) * 20 : 0;
  const average = attempts.length ? Math.round(attempts.reduce((sum, item) => sum + item.score, 0) / attempts.length * 20) : 0;
  return (
    <Screen>
      <Header eyebrow="TEST YOUR KNOWLEDGE" title="Fashion Style Quiz" />
      <Mentor text="Ready to test your eye? I’ll show you five outfits and you identify the style. You have 15 seconds per question. Let’s find out how sharp your fashion sense really is." />
      <View style={s.quizFacts}>
        {['5 Questions', '15s Each', '10+ Styles', 'All Categories'].map(value => <View key={value} style={s.quizFact}><Text style={s.cardTitle}>{value}</Text></View>)}
      </View>
      {attempts.length > 0 && <>
        <Text style={s.inputLabel}>YOUR STATISTICS</Text>
        <View style={s.stats}>
          <View style={s.stat}><Text style={s.statValue}>{best}%</Text><Text style={s.micro}>BEST SCORE</Text></View>
          <View style={s.stat}><Text style={[s.statValue, {color: colors.emerald}]}>{average}%</Text><Text style={s.micro}>AVERAGE</Text></View>
        </View>
        <Text style={s.inputLabel}>RECENT ATTEMPTS</Text>
        {attempts.slice(0, 3).map(item => <View key={item.id} style={s.attempt}><Text style={s.body}>{new Date(item.date).toLocaleDateString()}</Text><Text style={s.goldText}>{item.score}/5 · {item.duration}s</Text></View>)}
      </>}
      <Button label={attempts.length ? '↻  Play Again' : '▶  Start Quiz'} onPress={() => navigation.navigate('QuizPlay')} />
    </Screen>
  );
}

export function QuizPlayScreen({navigation}: NativeStackScreenProps<RootParams, 'QuizPlay'>) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(15);
  const [locked, setLocked] = useState(false);
  const started = useRef(Date.now());
  const next = useCallback((correct: boolean) => {
    if (locked) {
      return;
    }
    setLocked(true);
    const finalScore = score + Number(correct);
    setScore(finalScore);
    setTimeout(() => {
      if (index === quiz.length - 1) {
        navigation.replace('QuizResult', {score: finalScore, duration: Math.round((Date.now() - started.current) / 1000)});
      } else {
        setIndex(value => value + 1);
        setTime(15);
        setLocked(false);
      }
    }, 450);
  }, [index, locked, navigation, score]);
  useEffect(() => {
    const timer = setInterval(() => setTime(value => {
      if (value <= 1) {
        clearInterval(timer);
        next(false);
        return 0;
      }
      return value - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [index, next]);
  const item = quiz[index];
  return (
    <Screen scroll={false}>
      <View style={s.quizTop}><Text style={s.muted}>Question {index + 1} of 5</Text><View style={s.timer}><Text style={s.online}>{time}</Text></View></View>
      <View style={s.timerTrack}><View style={[s.timerFill, {width: `${time / 15 * 100}%`}]} /></View>
      <ImageBackground source={item.image} style={s.quizImage} imageStyle={s.quizImageStyle}>
        <View style={s.articleShade} />
        <View style={s.quizPrompt}><Text style={s.micro}>IDENTIFY THE STYLE</Text><Text style={s.articleTitle}>What fashion style is shown?</Text></View>
      </ImageBackground>
      <View style={s.options}>
        {item.options.map((option, optionIndex) => <Pressable disabled={locked} key={option} onPress={() => next(option === item.answer)} style={s.option}><Text style={s.optionLetter}>{String.fromCharCode(65 + optionIndex)}</Text><Text style={s.cardTitle}>{option}</Text></Pressable>)}
      </View>
      <View style={s.quizNote}><Text style={s.eyebrow}>MARCO’S NOTE</Text><Text style={s.cardDescription}>Look at silhouette, fabric and attitude before choosing a label.</Text></View>
    </Screen>
  );
}

export function QuizResultScreen({route, navigation}: NativeStackScreenProps<RootParams, 'QuizResult'>) {
  const {addAttempt} = useStore();
  const recorded = useRef(false);
  useEffect(() => {
    if (!recorded.current) {
      recorded.current = true;
      addAttempt(route.params.score, route.params.duration);
    }
  }, [addAttempt, route.params.duration, route.params.score]);
  const percent = route.params.score * 20;
  return (
    <Screen scroll={false}>
      <View style={s.center}>
        <Text style={s.resultStar}>★</Text>
        <Text style={s.resultTitle}>{percent >= 80 ? 'Style Authority' : percent >= 60 ? 'Style Apprentice' : 'Style Explorer'}</Text>
        <Text style={s.muted}>QUIZ COMPLETE</Text>
        <View style={s.resultRing}><Text style={s.resultPercent}>{percent}%</Text><Text style={s.micro}>ACCURACY</Text></View>
        <View style={s.resultStats}>
          <View style={s.resultStat}><Text style={s.online}>{route.params.score}</Text><Text style={s.micro}>CORRECT</Text></View>
          <View style={s.resultStat}><Text style={s.deleteText}>{5 - route.params.score}</Text><Text style={s.micro}>WRONG</Text></View>
          <View style={s.resultStat}><Text style={s.goldText}>{route.params.duration}s</Text><Text style={s.micro}>TIME</Text></View>
        </View>
        <Mentor text={percent >= 80 ? 'Excellent eye. You read silhouette and styling signals with confidence.' : 'Good effort. Keep studying proportions, textures and the small details that define a style.'} />
        <Button label="↻  Play Again" onPress={() => navigation.replace('QuizPlay')} />
        <Button secondary label="Back Home" onPress={() => navigation.navigate('Tabs')} />
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  safe: {flex: 1, backgroundColor: colors.background},
  screen: {padding: 16, paddingBottom: 34, gap: 14},
  screenFlex: {flex: 1, padding: 16},
  text: {color: colors.text},
  body: {color: colors.muted, fontSize: 14, lineHeight: 22},
  muted: {color: colors.muted, fontSize: 12},
  goldText: {color: colors.gold, fontSize: 12, fontWeight: '600'},
  header: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2},
  eyebrow: {color: colors.gold, fontSize: 10, letterSpacing: 2, fontWeight: '700', marginBottom: 7},
  title: {color: colors.text, fontSize: 27, fontFamily: titleFont, fontWeight: '700'},
  button: {minHeight: 52, borderRadius: 14, backgroundColor: colors.gold, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 18, marginTop: 4},
  buttonCompact: {minHeight: 40, marginTop: 0},
  buttonSecondary: {backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border},
  buttonDisabled: {backgroundColor: '#20202A'},
  buttonText: {color: '#09090D', fontSize: 15, fontWeight: '800'},
  buttonTextSecondary: {color: colors.text},
  pressed: {opacity: 0.78, transform: [{scale: 0.99}]},
  launch: {flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', overflow: 'hidden'},
  launchGlow: {position: 'absolute', width: 330, height: 330, borderRadius: 165, backgroundColor: '#B27B1530', bottom: -125, shadowColor: colors.gold, shadowOpacity: 1, shadowRadius: 70},
  launchLogoWrap: {alignItems: 'center', gap: 13},
  launchLogo: {width: 230, height: 230, borderRadius: 52},
  brand: {color: '#F0CF79', fontSize: 30, letterSpacing: 8, fontFamily: titleFont, fontWeight: '700', marginTop: 12},
  brandTag: {color: colors.muted, fontSize: 10, letterSpacing: 4},
  waveRow: {position: 'absolute', bottom: 34, height: 44, flexDirection: 'row', alignItems: 'center', gap: 8},
  wave: {width: 3, borderRadius: 2, backgroundColor: colors.gold},
  onboardingSafe: {flex: 1, backgroundColor: colors.background},
  onboardingImage: {flexShrink: 0},
  onboardingImageStyle: {resizeMode: 'cover'},
  onboardingShade: {position: 'absolute', inset: 0, backgroundColor: '#05050A42'},
  onboardingTop: {padding: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  dots: {flexDirection: 'row', gap: 6, marginLeft: '42%'},
  dot: {height: 6, width: 6, borderRadius: 4, backgroundColor: '#AAA8'},
  skip: {borderWidth: 1, borderColor: '#FFFFFF38', borderRadius: 18, paddingHorizontal: 15, paddingVertical: 8},
  onboardingContent: {flex: 1, padding: 20, paddingTop: 0, paddingBottom: 18, gap: 12},
  onboardingContentCompact: {paddingHorizontal: 16, paddingBottom: 10, gap: 7},
  featureIcon: {width: 46, height: 46, borderRadius: 23, justifyContent: 'center', alignItems: 'center', marginTop: -23},
  featureIconCompact: {width: 38, height: 38, borderRadius: 19, marginTop: -19},
  featureIconText: {color: '#111', fontSize: 21, fontWeight: '800'},
  featureIconTextCompact: {fontSize: 17},
  onboardingTitle: {color: colors.text, fontSize: 28, lineHeight: 34, fontFamily: titleFont, fontWeight: '700'},
  onboardingTitleCompact: {fontSize: 23, lineHeight: 27},
  onboardingBodyCompact: {fontSize: 12, lineHeight: 17},
  mentor: {backgroundColor: colors.surface, borderWidth: 1, borderRadius: 16, padding: 12, flexDirection: 'row', gap: 12},
  mentorCompact: {borderRadius: 13, padding: 9, gap: 9},
  avatar: {width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: colors.gold, overflow: 'hidden', backgroundColor: '#17110A'},
  avatarCompact: {width: 34, height: 34, borderRadius: 17},
  avatarImage: {width: '100%', height: '100%'},
  mentorCopy: {flex: 1, gap: 5},
  mentorName: {fontSize: 9, letterSpacing: 1.1, fontWeight: '700'},
  mentorNameCompact: {fontSize: 8, letterSpacing: 0.8},
  mentorText: {color: '#CCC9D0', fontSize: 12, lineHeight: 18, fontStyle: 'italic'},
  mentorTextCompact: {fontSize: 10, lineHeight: 14},
  progressRow: {flexDirection: 'row', gap: 6},
  progress: {height: 3, backgroundColor: colors.border, borderRadius: 2, flex: 1},
  progressActive: {backgroundColor: colors.gold},
  outfitGrid: {gap: 9},
  slot: {minHeight: 70, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, borderRadius: 13, flexDirection: 'row', alignItems: 'center', overflow: 'hidden'},
  slotFilled: {borderColor: `${colors.gold}66`},
  slotImage: {width: 78, height: 70, resizeMode: 'cover'},
  slotIcon: {width: 70, textAlign: 'center', color: colors.gold, fontSize: 24},
  slotCopy: {paddingHorizontal: 12, flex: 1, gap: 5},
  micro: {color: '#777580', fontSize: 9, letterSpacing: 0.5},
  cardTitle: {color: colors.text, fontSize: 13, lineHeight: 18, fontWeight: '700'},
  cardDescription: {color: colors.muted, fontSize: 11, lineHeight: 16},
  modalShade: {flex: 1, backgroundColor: '#000000AA', justifyContent: 'flex-end'},
  sheet: {backgroundColor: '#0F0F1C', borderTopLeftRadius: 26, borderTopRightRadius: 26, borderWidth: 1, borderColor: colors.border, maxHeight: '89%', padding: 20, gap: 14},
  sheetHandle: {width: 40, height: 4, backgroundColor: '#484754', borderRadius: 2, alignSelf: 'center'},
  sheetHeader: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  close: {width: 36, height: 36, borderRadius: 18, backgroundColor: colors.surfaceAlt, justifyContent: 'center', alignItems: 'center'},
  closeText: {color: colors.muted, fontSize: 26, lineHeight: 28},
  pickerList: {paddingVertical: 10},
  pickerItem: {width: '48%', margin: '1%', backgroundColor: colors.surface, borderRadius: 12, overflow: 'hidden', paddingBottom: 9},
  pickerImage: {width: '100%', height: 130, resizeMode: 'cover', marginBottom: 8},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center', gap: 18},
  analysisRing: {width: 130, height: 130, borderRadius: 65, borderWidth: 4, borderColor: colors.gold, padding: 12, shadowColor: colors.gold, shadowOpacity: 0.5, shadowRadius: 22},
  analysisAvatar: {width: '100%', height: '100%', borderRadius: 55},
  loadingDots: {color: colors.gold, fontSize: 24, letterSpacing: 5},
  scoreCard: {padding: 16, backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: 16},
  score: {width: 64, height: 64, borderWidth: 4, borderColor: colors.gold, borderRadius: 32, justifyContent: 'center', alignItems: 'center'},
  scoreValue: {color: colors.gold, fontSize: 22, fontWeight: '800'},
  metrics: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  metric: {width: '48.7%', padding: 12, borderRadius: 12, backgroundColor: colors.surface, gap: 9},
  track: {height: 3, backgroundColor: colors.border},
  trackFill: {width: '82%', height: 3, backgroundColor: colors.emerald},
  tipCard: {backgroundColor: '#09201C', borderWidth: 1, borderColor: '#0E4B3C', padding: 14, borderRadius: 14},
  add: {width: 44, height: 44, borderRadius: 22, backgroundColor: colors.gold, justifyContent: 'center', alignItems: 'center', shadowColor: colors.gold, shadowOpacity: 0.45, shadowRadius: 16},
  addText: {fontSize: 24, color: '#101012'},
  stats: {flexDirection: 'row', gap: 10},
  stat: {flex: 1, minHeight: 68, backgroundColor: colors.surface, borderRadius: 13, borderWidth: 1, borderColor: colors.border, padding: 12, justifyContent: 'space-between'},
  statValue: {color: colors.gold, fontSize: 20, fontWeight: '800'},
  chips: {gap: 8, paddingVertical: 2},
  chip: {borderRadius: 20, paddingHorizontal: 14, paddingVertical: 9, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface},
  chipActive: {backgroundColor: colors.gold, borderColor: colors.gold},
  chipText: {color: colors.muted, fontSize: 12},
  chipTextActive: {color: '#111', fontWeight: '700'},
  wardrobeGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: 10},
  clothingCard: {width: '48.5%', backgroundColor: colors.surface, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: colors.border},
  clothingImage: {width: '100%', height: 142, resizeMode: 'cover', backgroundColor: '#EAEAEA'},
  clothingCopy: {padding: 10, gap: 6},
  deleteSmall: {borderWidth: 1, borderColor: `${colors.red}55`, borderRadius: 8, padding: 7, alignItems: 'center'},
  deleteText: {color: colors.red, fontSize: 12, fontWeight: '600'},
  inputLabel: {color: '#85838E', fontSize: 10, letterSpacing: 1.4, marginTop: 8, marginBottom: 7},
  photoPicker: {height: 140, borderRadius: 17, overflow: 'hidden', backgroundColor: colors.surfaceAlt, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border},
  photoPreview: {width: '100%', height: '100%', resizeMode: 'cover'},
  photoIcon: {color: '#5D5B68', fontSize: 35},
  input: {height: 50, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.surfaceAlt, color: colors.text, paddingHorizontal: 14, fontSize: 14},
  chatHeader: {height: 68, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: 10},
  chatIdentity: {flex: 1},
  online: {color: colors.emerald, fontSize: 11, fontWeight: '600'},
  clear: {borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, borderRadius: 16, paddingHorizontal: 13, paddingVertical: 8},
  chatScroll: {flex: 1},
  chatMessages: {padding: 16, gap: 12},
  bubble: {maxWidth: '83%', borderRadius: 16, padding: 13},
  mentorBubble: {alignSelf: 'flex-start', backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border},
  userBubble: {alignSelf: 'flex-end', backgroundColor: '#1B180F', borderWidth: 1, borderColor: `${colors.gold}55`},
  bubbleText: {color: '#D9D6DE', fontSize: 13, lineHeight: 20},
  bubbleActions: {flexDirection: 'row', gap: 7, marginTop: 10},
  miniAction: {paddingHorizontal: 9, paddingVertical: 5, backgroundColor: colors.background, borderRadius: 11},
  savedText: {color: colors.gold, fontSize: 11},
  questionPanel: {maxHeight: 238, borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: 14, paddingBottom: 10, backgroundColor: '#090912'},
  questionScroll: {maxHeight: 192},
  question: {padding: 11, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 11, marginBottom: 7},
  questionText: {color: '#B7B4BF', fontSize: 11, lineHeight: 15},
  count: {padding: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.surface},
  empty: {alignItems: 'center', paddingVertical: 70, gap: 12},
  emptyIcon: {color: colors.gold, fontSize: 38},
  adviceCard: {backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 17, padding: 15, gap: 10},
  adviceMeta: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  adviceTag: {color: colors.gold, fontSize: 9, borderWidth: 1, borderColor: `${colors.gold}55`, borderRadius: 9, paddingHorizontal: 8, paddingVertical: 5},
  adviceActions: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  row: {flexDirection: 'row', gap: 8},
  squareAction: {width: 34, height: 32, borderRadius: 9, borderWidth: 1, borderColor: colors.border, justifyContent: 'center', alignItems: 'center'},
  squareDanger: {borderColor: `${colors.red}55`},
  articleCard: {height: 102, borderWidth: 1, borderColor: colors.border, borderRadius: 17, overflow: 'hidden'},
  articleFeatured: {height: 265},
  articleHero: {width: '100%', height: '100%'},
  articleThumb: {width: '100%', height: '100%'},
  articleImage: {borderRadius: 16},
  articleShade: {position: 'absolute', inset: 0, backgroundColor: '#02020766'},
  articleOverlay: {position: 'absolute', left: 16, right: 50, bottom: 15},
  articleLabel: {color: colors.emerald, fontSize: 9, letterSpacing: 1, fontWeight: '700', marginBottom: 7},
  articleHeroTitle: {color: colors.text, fontFamily: titleFont, fontSize: 23, lineHeight: 27, fontWeight: '700'},
  articleTitle: {color: colors.text, fontFamily: titleFont, fontSize: 16, lineHeight: 20, fontWeight: '700'},
  heart: {position: 'absolute', top: 12, right: 12, width: 36, height: 36, borderRadius: 18, backgroundColor: '#17171CCC', justifyContent: 'center', alignItems: 'center'},
  heartText: {color: colors.text, fontSize: 17},
  heartActive: {color: colors.red, fontSize: 17},
  detailHero: {height: 285},
  back: {position: 'absolute', top: 16, left: 16, borderRadius: 18, paddingHorizontal: 13, paddingVertical: 9, backgroundColor: '#16161BCC'},
  articleBody: {padding: 20, paddingBottom: 40},
  articleDetailTitle: {color: colors.text, fontFamily: titleFont, fontSize: 29, lineHeight: 35, fontWeight: '700', marginBottom: 13},
  articleLead: {color: '#C0BDC6', fontSize: 16, lineHeight: 26, fontStyle: 'italic', marginBottom: 20},
  articleParagraph: {color: '#BCB9C2', fontSize: 15, lineHeight: 25, marginBottom: 20},
  articleButtons: {flexDirection: 'row', gap: 10},
  flex: {flex: 1},
  quizFacts: {flexDirection: 'row', flexWrap: 'wrap', gap: 9},
  quizFact: {width: '48.6%', height: 58, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, borderRadius: 12, justifyContent: 'center', padding: 12},
  attempt: {backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 11, padding: 12, flexDirection: 'row', justifyContent: 'space-between'},
  quizTop: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  timer: {width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: colors.emerald, justifyContent: 'center', alignItems: 'center'},
  timerTrack: {height: 3, backgroundColor: colors.border, marginTop: 8},
  timerFill: {height: 3, backgroundColor: colors.emerald},
  quizImage: {height: 260, marginTop: 10},
  quizImageStyle: {borderRadius: 13},
  quizPrompt: {position: 'absolute', bottom: 18, left: 16},
  options: {flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14},
  option: {width: '48.5%', height: 54, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 12},
  optionLetter: {color: '#696773', fontSize: 10},
  quizNote: {position: 'absolute', left: 16, right: 16, bottom: 16, borderWidth: 1, borderColor: `${colors.gold}44`, borderRadius: 12, padding: 13, backgroundColor: colors.surface},
  resultStar: {fontSize: 52, color: colors.gold},
  resultTitle: {fontFamily: titleFont, color: colors.blue, fontSize: 23, fontWeight: '700'},
  resultRing: {width: 120, height: 120, borderRadius: 60, borderWidth: 6, borderColor: colors.blue, justifyContent: 'center', alignItems: 'center'},
  resultPercent: {color: colors.blue, fontSize: 28, fontWeight: '800'},
  resultStats: {flexDirection: 'row', gap: 9, alignSelf: 'stretch'},
  resultStat: {flex: 1, height: 65, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, justifyContent: 'center', alignItems: 'center', gap: 6},
  tabBar: {backgroundColor: '#090911', borderTopColor: colors.border, height: Platform.OS === 'ios' ? 82 : 64, paddingTop: 6},
  tabLabel: {fontSize: 9, marginBottom: Platform.OS === 'ios' ? 0 : 6},
  tabIcon: {fontSize: 20, height: 24},
});
