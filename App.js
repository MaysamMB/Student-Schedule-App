import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import AntDesign from '@expo/vector-icons/AntDesign';
import { FontAwesome } from '@expo/vector-icons';
const Card = (props) => {
  const [counter, setCounter] = useState(props.count);
  return <View style={[styles.card]}>
    <Text style={[styles.card_begin, styles.format_text]}>{props.begin}</Text>
    <Text style={[styles.card_surah, styles.format_text]}>{props.surah}</Text>
    <Text style={[styles.card_name, styles.format_text]}>{props.name}</Text>
    <Text style={[styles.card_note]}>{props.note}</Text>
    <View style={[styles.coutn_box]}>
      <View style={[styles.row]}>
        <Text style={{fontSize: 18}}>{props.count}</Text>
        <FontAwesome name="share-square-o" size={24} color="black" />
      </View>
      <View style={[styles.card_counter]}>
        <Pressable onPress={() =>
          {
            if (counter > 0) {
              setCounter(counter - 1)
            }
          }
        }>
          <Text style={[styles.card_counter_text]}>{counter}</Text>
        </Pressable>
      </View>
      <View style={[styles.row]}>
        <Pressable onPress={() => setCounter(props.count)}>
          <AntDesign name="reload" size={24} color="black" />
        </Pressable>
          
        <Text style={{fontSize: 18}}>{props.number}</Text>
      </View>
    </View>
</View>
}
export default function App() {
  let num = 1;
  let cards_content = [
    {
      begin: 'أعوذ بالله من الشيطان الرجيم',
      surah: ' اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ ',
      name: '[آية الكرسي - البقرة 255]',
      note: 'من قالها حين يصبح أجير من الجن حتى يمسي ومن قالها حين يمسي أجير من الجن حتى يصبح.',
      count: 1,
      number: num++,
    },
    { 
      begin: 'بسم الله الرحمن الرحيم',
      surah: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ',
      name: '',
      note: 'من قالها ثلاث مرات حين يصبح وحين يمسي كفته من كل شيء (الاخلاص والمعوذتين).',
      count: 3,
      number: num++,
    },
    {
      begin: 'بسم الله الرحمن الرحيم',
      surah: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ',
      name: '',
      note: '',
      count: 3,
      number: num++,
    },
    {
      begin: 'بسم الله الرحمن الرحيم',
      surah: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَٰهِ النَّاسِ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَالنَّاسِ ',
      name: '',
      note: '',
      count: 3,
      number: num++,
    },
    {
      begin: '',
      surah: 'أصبحنا وأصبح الملك لله والحمد لله لا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ ',
      name: '',
      note: '',
      count: 3,
      number: num++,
    },
    {
      begin: '',
      surah: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ ',
      name: '',
      note: 'من قاله حين يصبح وحين يمسي غفر له ما تقدم من ذنبه.',
      count: 1,
      number: num++,
    },
    {
      begin: '',
      surah: 'رَضيـتُ بِاللهِ رَبَّـاً وَبِالإسْلامِ ديـناً وَبِمُحَـمَّدٍ صلى الله عليه وسلم نَبِيّـاً.',
      name: '',
      note: 'من قالها حين يصبح وحين يمسى كان حقا على الله أن يرضيه يوم القيامة.',
      count: 3,
      number: num++,
    },
    {
      begin: '',
      surah: 'اللّهُـمَّ إِنِّـي أَصْبَـحْتُ أُشْـهِدُك ، وَأُشْـهِدُ حَمَلَـةَ عَـرْشِـك ، وَمَلَائِكَتَكَ ، وَجَمـيعَ خَلْـقِك ، أَنَّـكَ أَنْـتَ اللهُ لا إلهَ إلاّ أَنْـتَ وَحْـدَكَ لا شَريكَ لَـك ، وَأَنَّ ُ مُحَمّـداً عَبْـدُكَ وَرَسـولُـك.',
      name: '',
      note: 'من قالها أعتقه الله من النار.',
      count: 4,
      number: num++,
    },
    {
      begin: '',
      surah: 'اللّهُـمَّ ما أَصْبَـَحَ بي مِـنْ نِعْـمَةٍ أَو بِأَحَـدٍ مِـنْ خَلْـقِك ، فَمِـنْكَ وَحْـدَكَ لا شريكَ لَـك ، فَلَـكَ الْحَمْـدُ وَلَـكَ الشُّكْـر. ',
      name: '',
      note: 'من قالها حين يصبح أدى شكر يومه.',
      count: 1,
      number: num++,
    },
    {
      begin: '',
      surah: 'حَسْبِـيَ اللّهُ لا إلهَ إلاّ هُوَ عَلَـيهِ تَوَكَّـلتُ وَهُوَ رَبُّ العَرْشِ العَظـيم.',
      name: '',
      note: 'من قالها كفاه الله ما أهمه من أمر الدنيا والأخرة.',
      count: 7,
      number: num++,
    },
    {
      begin: '',
      surah: 'بِسـمِ اللهِ الذي لا يَضُـرُّ مَعَ اسمِـهِ شَيءٌ في الأرْضِ وَلا في السّمـاءِ وَهـوَ السّمـيعُ العَلـيم.',
      name: '',
      note: 'لم يضره من الله شيء.',
      count: 3,
      number: num++,
    },
    {
      begin: '',
      surah: 'اللّهُـمَّ بِكَ أَصْـبَحْنا وَبِكَ أَمْسَـينا ، وَبِكَ نَحْـيا وَبِكَ نَمُـوتُ وَإِلَـيْكَ النُّـشُور. ',
      name: '',
      note: '',
      count: 1,
      number: num++,
    },
  ];
  return (
    <View style={styles.container}>
      <ScrollView>
        
        <View style={styles.home_bar}>
          <AntDesign name="bars" size={24} color="white" />
          <AntDesign name="arrow-left" size={24} color="white" />

          <View style={styles.arrow_row}>
            <AntDesign name="left" size={20} color="white" />
            <AntDesign name="caret-down" size={24} color="white" />
            <Text style={styles.home_bar_text}>أذكار الصباح</Text>
            <AntDesign name="right" size={20} color="white" />
          </View>  {/* arrow row */}

          <FontAwesome name="star-o" size={24} color="white" />
          <AntDesign name="setting" size={24} color="white" />
        </View>  {/* home bar */}

        {cards_content.map((obj) => <Card begin={obj.begin}
          surah={obj.surah}
          name={obj.name}
          note={obj.note}
          count={obj.count}
          number={obj.number}
        />)}
        
        <StatusBar style="auto" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9BB4C0',
    justifyContent: 'flex-start',
  },
  home_bar: {
    flexDirection: 'row',
    width: '100%',
    height: 70,
    backgroundColor: '#758A93',
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  arrow_row: {
    flexDirection: 'row',
    gap: 8,
  },
 home_bar_text: {
    color: 'white',
    fontSize: 20,
    fontWeight: '500',
    marginTop: -3,
 },
 card: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    elevation: 3,
    marginTop: 15,
    alignSelf: 'center',
  },
  format_text: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  card_begin: {
    color: '#E9B63B',
    textAlign: 'center',
  },
  card_surah: {
    textAlign: 'justify',
  },
  card_name: {
    color: 'gray',
    textAlign: 'left'
  },
  card_note: {
    color: '#C66E52',
    fontSize: 15,
  },
  coutn_box: {
    width: '100%',
    height: 120,
    alignSelf: 'center',
    backgroundColor: '#9BB4C0',
    marginTop: 10,
    borderRadius: 15,
    padding: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card_counter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  card_counter_text: {
    fontSize: 30,
    
  },
});
