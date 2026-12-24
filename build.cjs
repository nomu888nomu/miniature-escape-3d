// Build a single HTML file for use without a server or an internet connection.
const fs = require('node:fs')
const path = require('node:path')
const read = (name, encoding = 'utf8') => fs.readFileSync(path.join(__dirname, name), encoding)
const previews = Array.from({length: 6}, (_, i) =>
  'data:image/webp;base64,' + read('room' + (i+1) + '.webp', 'base64'))
const output = path.resolve(process.argv[2] || 'little-rooms.html')
if (output === path.resolve(__dirname,'index.html')) throw Error('Please choose a different output path')
const html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>\n'+read('style.css')+'\n</style>')
  .replace(/<script src="([\w.-]+)"><\/script>/g, (_, name) => {
    let code = read(name)
    if (name === 'three.min.js') code = '/*\n'+read('Three-LICENSE.txt')+'\n*/\n'+code
    if (name === 'guide-ui.js') {
      const frames = [0,1,2].map(n => 'data:image/png;base64,' + read('elf_boil_'+n+'.png','base64'))
      code = code.replace(/^const elfFrames = .*$/m, () => 'const elfFrames = '+JSON.stringify(frames))
    }
    if (name === 'ui.js') {
      code = code.replace("function thumbSrc(k){return 'room'+k+'.webp'}",
        () => 'const thumbnails = '+JSON.stringify(previews)+'\nfunction thumbSrc(k){return thumbnails[k-1]}')
    }
    return '<script>\n'+code.replace(/<\/script/gi,'<\\/script')+'\n</script>'
  })
if (html.includes('<script src=') || html.includes("'elf_boil_0.png'")) throw Error('Unbundled asset')
fs.writeFileSync(output, html)
console.log(output)
