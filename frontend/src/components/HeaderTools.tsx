import React,{useEffect,useState} from 'react';
import {Modal,Platform,Pressable,ScrollView,Text,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {FONT_SIZES,FONTS,PALETTES,useAppearance} from '../lib/appearance';

const Chip=({label,active,color,onPress}:{label:string;active?:boolean;color:string;onPress:()=>void})=>(
  <Pressable onPress={onPress} style={{backgroundColor:color,opacity:active?1:0.7,borderWidth:active?3:0,borderColor:'#fff',
    paddingHorizontal:12,paddingVertical:8,borderRadius:999,margin:3}}>
    <Text style={{color:'#fff',fontWeight:'700',fontSize:12}}>{label}</Text>
  </Pressable>
);
const Section=({title,children}:any)=>(
  <View className="mb-3"><Text style={{fontWeight:'700',marginBottom:4}}>{title}</Text>
    <View style={{flexDirection:'row',flexWrap:'wrap'}}>{children}</View></View>
);

export function AppearanceMenu(){
  const [open,setOpen]=useState(false);
  const a=useAppearance();
  const colors=['#EF4444','#F59E0B','#10B981','#3B82F6'];
  return(<>
    <Pressable onPress={()=>setOpen(true)} className="p-2 rounded-full bg-indigo-500 mx-1" accessibilityLabel="Customize site">
      <Ionicons name="color-palette" size={20} color="#fff"/>
    </Pressable>
    <Modal transparent visible={open} animationType="fade" onRequestClose={()=>setOpen(false)}>
      <Pressable style={{flex:1,backgroundColor:'rgba(0,0,0,0.35)'}} onPress={()=>setOpen(false)}>
        <Pressable onPress={e=>e.stopPropagation()} style={{position:'absolute',top:56,right:12,width:310,maxHeight:'80%',
          backgroundColor:a.palette.bg,borderRadius:20,borderWidth:2,borderColor:a.palette.accent,padding:14,
          shadowColor:'#000',shadowOpacity:0.3,shadowRadius:16,elevation:12}}>
          <ScrollView>
            <Section title="1. Font size">
              {FONT_SIZES.map((f,i)=><Chip key={f.id} label={f.label} color={colors[i]} active={a.sizeId===f.id} onPress={()=>a.set({sizeId:f.id})}/>)}
            </Section>
            <Section title="2. Day / Night palette">
              {PALETTES.map(p=><Chip key={p.id} label={p.label} color={p.accent} active={a.paletteId===p.id} onPress={()=>a.set({paletteId:p.id})}/>)}
            </Section>
            <Section title="3. Font family">
              {FONTS.map((f,i)=><Chip key={f.id} label={f.label} color={colors[(i+1)%4]} active={a.fontId===f.id} onPress={()=>a.set({fontId:f.id})}/>)}
            </Section>
            <Section title="4. Style">
              <Chip label="Bold" color="#8B5CF6" active={a.bold} onPress={()=>a.set({bold:!a.bold})}/>
              <Chip label="Italic" color="#EC4899" active={a.italic} onPress={()=>a.set({italic:!a.italic})}/>
              <Chip label="Underline" color="#14B8A6" active={a.underline} onPress={()=>a.set({underline:!a.underline})}/>
            </Section>
            <Section title="5. Letter case">
              <Chip label="UPPERCASE" color="#F97316" active={a.textCase==='uppercase'} onPress={()=>a.set({textCase:a.textCase==='uppercase'?'none':'uppercase'})}/>
              <Chip label="lowercase" color="#06B6D4" active={a.textCase==='lowercase'} onPress={()=>a.set({textCase:a.textCase==='lowercase'?'none':'lowercase'})}/>
            </Section>
            <Pressable onPress={a.reset}><Text style={{color:a.palette.accent,fontWeight:'700'}}>Reset all</Text></Pressable>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  </>);
}

const MARKERS=['#FDE047','#86EFAC','#F9A8D4','#7DD3FC'];

export function HighlightTool(){
  const [on,setOn]=useState(false);
  const [color,setColor]=useState(MARKERS[0]);
  useEffect(()=>{
    if(Platform.OS!=='web'||!on)return;
    const onUp=()=>{
      const sel=window.getSelection(); if(!sel||sel.isCollapsed)return;
      const r=sel.getRangeAt(0);
      const mark=document.createElement('mark');
      mark.dataset.marker='1';
      mark.style.cssText=`background:${color};color:inherit;border-radius:3px;padding:0 2px`;
      try{r.surroundContents(mark)}catch{mark.appendChild(r.extractContents());r.insertNode(mark)}
      sel.removeAllRanges();
    };
    document.addEventListener('mouseup',onUp);
    return()=>document.removeEventListener('mouseup',onUp);
  },[on,color]);
  const clearAll=()=>{if(Platform.OS==='web')document.querySelectorAll('mark[data-marker]').forEach(m=>m.replaceWith(...Array.from(m.childNodes)))};
  return(
    <View style={{flexDirection:'row',alignItems:'center'}}>
      <Pressable onPress={()=>setOn(!on)} className="p-2 rounded-full mx-1" style={{backgroundColor:on?color:'#F59E0B'}} accessibilityLabel="Highlighter">
        <Ionicons name="brush" size={20} color={on?'#000':'#fff'}/>
      </Pressable>
      {on&&<>
        {MARKERS.map(c=><Pressable key={c} onPress={()=>setColor(c)} style={{width:18,height:18,borderRadius:9,backgroundColor:c,marginHorizontal:2,borderWidth:color===c?2:0}}/>)}
        <Pressable onPress={clearAll} className="p-1"><Ionicons name="trash" size={16} color="#EF4444"/></Pressable>
      </>}
    </View>
  );
}

export const HeaderTools=()=><View style={{flexDirection:'row'}}><HighlightTool/><AppearanceMenu/></View>;