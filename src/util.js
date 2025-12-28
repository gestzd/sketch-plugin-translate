import sketch from 'sketch'
import {translate} from './my-util'
// documentation: https://developer.sketchapp.com/reference/api/

export default function replaceText(targetLanguage) {
  sketch.UI.message("It's alive123 🙌")
  const doc=sketch.getSelectedDocument();
  const selectedLayers=doc.selectedLayers;
  const selectedCount=selectedLayers.length;
  
  if(selectedCount===0){
    console.log("No layer selected")
  }else{
    console.log(`${selectedCount} layers selected`)
    var selectedTextLayersId=getSelectedTextLayer(selectedLayers.layers)
    var selectedTextLayers=[];
    selectedTextLayersId.forEach(layerId=>{
      selectedTextLayers.push(doc.getLayerWithID(layerId))
    })
    replaceTextLayer(selectedTextLayers,targetLanguage)
  }
}


function getSelectedTextLayer(layers){
    const textLayers=[];
    if(!Array.isArray(layers)||layers.length===0){
      console.log(`getSelectedTextLayer failed`)
      console.log(Array.isArray(layers)?"isArray":"isnotArray")
      return
    }
    function collectTextLayer(layer){
      if(!layer||!layer.id||!layer.type){
        console.warn("无效图层对象，跳过")
        return
      }
      if(layer.type==="Text"){
        textLayers.push(layer.id)
        console.log(`getSelectTextLayer ${layer.id}-${layer.name} added`)
        return
      }
      if(layer.type==="Group"){
        if(!layer.layers||!Array.isArray(layer.layers)){
          console.log(`{id}-${name} is an empty group`)
        }else{
          layer.layers.forEach(element=>{
          collectTextLayer(element)
        })
        }
      }
      console.log(`${layer.id}-${layer.name} is not a text layer`)
        
      
    }
    layers.forEach(element=>{
      collectTextLayer(element)
    })
    console.log(`getSelectedTextLayers: ${textLayers.length} layers total`)
    return textLayers;
}
function replaceTextLayer(layers,targetLanguage){
    if(!Array.isArray(layers)||layers.length===0){
      console.log(`replaceTextLayer failed-`+Array.isArray(layers)?"isArray":"isnotArray")
      return
    }
    layers.forEach(layer=>{
      if(!layer||!layer.id||!layer.type){
        console.log(`replaceTextLayer 无效图层：layer.id:${layer.id}-layer.type:${layer.type}`)
      }
    })

    layers.forEach(layer=>{
      if(layer.locked){
        layer.locked=false;
        console.log(`replaceTextLayer$ ${layer.name} unlocked`)
      }
      // layer.text=targetText
      translate(layer.name,targetLanguage,(e,r)=>{
        layer.text=r
        console.log(`${layer.id},${layer.name},replace by ${r}`)
      })

    })
}