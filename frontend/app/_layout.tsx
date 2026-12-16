import '../global.css';
import {Slot} from 'expo-router';
import {useFonts,Caveat_500Medium} from '@expo-google-fonts/caveat';
import {FiraCode_400Regular} from '@expo-google-fonts/fira-code';
import {Datatype_400Regular} from '@expo-google-fonts/datatype';
import {ActivityIndicator,View} from 'react-native';
import {I18nProvider} from '../src/lib/i18n';
import {CatalogProvider} from '../src/lib/catalog';
import {AppearanceProvider} from '../src/lib/appearance';

export default function Root(){
  const [ok]=useFonts({Caveat_500Medium,FiraCode_400Regular,Datatype_400Regular});
  if(!ok)return <View className="flex-1 items-center justify-center"><ActivityIndicator/></View>;
  return(
    <I18nProvider><CatalogProvider>
      <AppearanceProvider><Slot/></AppearanceProvider>
    </CatalogProvider></I18nProvider>
  );
}