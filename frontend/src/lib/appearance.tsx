import React,{createContext,useContext,useMemo,useState} from 'react';
import {Platform,StyleSheet,Text,View} from 'react-native';

export const FONT_SIZES=[{id:0,label:'S',scale:1},{id:1,label:'M',scale:1.15},{id:2,label:'L',scale:1.3},{id:3,label:'XL',scale:1.5}];

export const PALETTES=[
  {id:'daylight',label:'Daylight',bg:'#FFFFFF',fg:'#111827',accent:'#2563EB'},
  {id:'sunrise', label:'Sunrise', bg:'#FFF4E5',fg:'#431407',accent:'#F97316'},
  {id:'midnight',label:'Midnight',bg:'#0F172A',fg:'#E2E8F0',accent:'#38BDF8'},
  {id:'neon',    label:'Neon',    bg:'#1B0B2E',fg:'#F8E7FF',accent:'#F472B6'},
];

export const FONTS=[
  {id:'caveat',  label:'Caveat',   family:'Caveat_500Medium'},
  {id:'fira',    label:'Fira Code',family:'FiraCode_400Regular'},
  {id:'datatype',label:'Datatype', family:'Datatype_400Regular'},
  {id:'arial',   label:'Arial',    family:Platform.select({web:'Arial, Helvetica, sans-serif',ios:'Arial',default:'sans-serif'})!},
];

type Case='none'|'uppercase'|'lowercase';
type State={sizeId:number;paletteId:string;fontId:string;bold:boolean;italic:boolean;underline:boolean;textCase:Case};
const initial:State={sizeId:0,paletteId:'daylight',fontId:'caveat',bold:false,italic:false,underline:false,textCase:'none'};

type Ctx=State&{set:(p:Partial<State>)=>void;reset:()=>void;palette:typeof PALETTES[0]};
const AppearanceCtx=createContext<Ctx|null>(null);
export const useAppearance=()=>useContext(AppearanceCtx)!;

export function AppearanceProvider({children}:{children:React.ReactNode}){
  const [s,setS]=useState<State>(initial);
  const value=useMemo<Ctx>(()=>({
    ...s,
    palette:PALETTES.find(p=>p.id===s.paletteId)!,
    set:p=>setS(prev=>({...prev,...p})),
    reset:()=>setS(initial),
  }),[s]);
  return(
    <AppearanceCtx.Provider value={value}>
      <View style={{flex:1,backgroundColor:value.palette.bg}}>{children}</View>
    </AppearanceCtx.Provider>
  );
}

const T:any=Text;
if(!T.__appearancePatched&&typeof T.render==='function'){
  const original=T.render;
  T.render=function(props:any,ref:any){
    const a=useContext(AppearanceCtx);
    if(!a)return original.call(this,props,ref);
    const flat:any=StyleSheet.flatten(props.style)||{};
    const scale=FONT_SIZES.find(f=>f.id===a.sizeId)!.scale;
    const style=[flat,{
      fontSize:(flat.fontSize??14)*scale,
      lineHeight:flat.lineHeight?flat.lineHeight*scale:undefined,
      color:flat.color??a.palette.fg,
      fontFamily:FONTS.find(f=>f.id===a.fontId)!.family,
      fontWeight:a.bold?'700':flat.fontWeight,
      fontStyle:a.italic?'italic':flat.fontStyle,
      textDecorationLine:a.underline?'underline':flat.textDecorationLine,
      textTransform:a.textCase==='none'?flat.textTransform:a.textCase,
    }];
    return original.call(this,{...props,style},ref);
  };
  T.__appearancePatched=true;
}