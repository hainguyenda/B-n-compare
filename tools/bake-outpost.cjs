const {createCanvas,GlobalFonts}=require('@napi-rs/canvas')
const p='src/lantern-delta/'
GlobalFonts.registerFromPath(p+'BarlowCondensed_700Bold.ttf','Barlow Condensed')
;(async()=>{let {W,H,makeMap}=await import('../'+p+'map.mjs')
const ctx=createCanvas(W,H).getContext('2d')
makeMap(ctx);require('fs').writeFileSync(p+'terrain.webp',ctx.canvas.toBuffer('image/webp',93))
})()
