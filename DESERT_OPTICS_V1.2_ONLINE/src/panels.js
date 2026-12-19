import * as T from 'three'
const cols=11,rows=5
export const panels=[]
const edge=(x,y)=>y*cols+x
function grid(w,id){
 // Share uneven boundaries on both faces. Each shard has independent side faces.
 const nodes=[],cells=[]
 let seed=45809+id
 const offset=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296-.5)*.202
 for(let j=0;j<=rows;j++){
  const line=[]
  for(let i=0;i<=cols;i++)
   line.push([w*(i/cols-.5)+(i===0||i===cols?0:offset()),-.13+2.17*j/rows+(j===0||j===rows?0:offset())])
  nodes.push(line)
 }
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const corners=[nodes[j][i],nodes[j][i+1],nodes[j+1][i+1],nodes[j+1][i]]
  let points=[]
  for(let k=0;k<4;k++){
   const a=corners[k],b=corners[(k+1)%4]
   points.push(a,[(a[0]+b[0])*.5+(k%2&&Math.abs(a[0])<w/2?.044*Math.sin(a[1]+b[1]+j):0),
    (a[1]+b[1])*.5+(k%2===0&&a[1]>-.12&&a[1]<2.03?.052*Math.cos(a[0]+b[0]+i):0)])
  }
  const neighbors=[j===0?-1:edge(i,j-1),i===cols-1?-1:edge(i+1,j),j===rows-1?-1:edge(i,j+1),i===0?-1:edge(i-1,j)]
  cells.push({points,i,j,neighbors,open:false,x:corners.reduce((s,a)=>s+a[0],0)*.25,y:corners.reduce((s,a)=>s+a[1],0)*.25})
 }
 return cells
}
function rebuild(wall){
 const pos=[],colors=[],uv=[],lookup=[]
 const {cells,mesh,id}=wall
 const color=new T.Color()
 function tri(i,a,b,c,col,side=false){
  color.set(col)
  for(const v of [a,b,c]){
   pos.push(...v);colors.push(color.r,color.g,color.b)
   uv.push((v[0]+id*.31+(side?v[2]:0))/3,(v[1]+(side?v[2]:0))/3)
  }
  lookup.push(i)
 }
 for(const [i,c] of cells.entries()){
  if(c.open)continue
  const d=.211,center=[c.x,c.y,d],reverse=[c.x,c.y,-d]
  for(let k=0;k<8;k++){
   const a=c.points[k],b=c.points[(k+1)%8]
   const f=[...a,d],g=[...b,d],l=[...a,-d],m=[...b,-d]
   tri(i,center,f,g,0xbca795);tri(i,reverse,m,l,0xbca795)
   const other=c.neighbors[k>>1]
   if(other<0||cells[other].open){
    tri(i,f,l,m,0x906f58,true);tri(i,f,m,g,0x9c826a,true)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.computeVertexNormals();mesh.geometry.dispose();mesh.geometry=geo
 wall.lookup=lookup;mesh.visible=lookup.length!==0
 if(mesh.visible)geo.computeBoundingSphere()
}
export function makePanel(where,id,y,world,surfaces,base){
 const [x,z,w]=where
 const mat=base.clone()
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 localPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPoint=position;')
  shader.fragmentShader='varying vec3 localPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    if(abs(localPoint.z)>.21){
     if(abs(localPoint.y-1.81)<.135){
      float paint=step(.49,fract((localPoint.x-.45*localPoint.y)*1.18));
      diffuseColor.rgb*=mix(vec3(.77,.15,.046),vec3(1.72,1.56,1.27),paint);
     }
     if(localPoint.y<.42)diffuseColor.rgb*=.69;
    }`)
 }
 const mesh=new T.Mesh(new T.BufferGeometry(),mat)
 mesh.position.set(x,y,z);mesh.receiveShadow=mesh.castShadow=true;mesh.layers.set(1)
 mesh.userData={fragile:true,panel:id,type:'wall'};mesh.name='Cover'+id
 const wall={id,mesh,cells:grid(w,id),where}
 panels.push(wall);world.add(mesh);surfaces.push(mesh);mesh.updateMatrixWorld()
 rebuild(wall)
}
export function removeCell(id,n){
 const w=panels[id],c=w?.cells[n]
 if(!c||c.open)return false
 c.open=true
 // Any island that loses its last link to the ground falls away.
 const live=new Set(),queue=[]
 for(let i=0;i<cols;i++)if(!w.cells[i].open){live.add(i);queue.push(i)}
 for(const i of queue)for(const j of w.cells[i].neighbors){
  if(j<0||live.has(j)||w.cells[j].open)continue
  live.add(j);queue.push(j)
 }
 for(const [i,a] of w.cells.entries())if(!live.has(i))a.open=true
 rebuild(w);return true
}
export function restorePanels(){
 for(const w of panels)if(w.cells.some(c=>c.open)){
  for(const c of w.cells)c.open=false
  rebuild(w)
 }
}
export function solidAt(where,x,r=.31){
 const panel=panels.find(w=>w.where===where)
 if(!panel)return true
 return panel.cells.some(c=>!c.open&&Math.abs(where[0]+c.x-x)<where[2]/(2*cols)+r)
}
