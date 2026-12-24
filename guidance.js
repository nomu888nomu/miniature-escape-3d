'use strict'

// These are dependencies of the walkthrough, not additional locks. The player can
// still solve a puzzle early. Once solved, we no longer need to reveal its clue.
const clueRequirements = {
  1: {gridLock:'wipeTill', shapeLock:'scrub', starLock:'slip'},
  2: {dropLock:'wash', quiltLock:'unwrapped', patchLock:'unwrapped', buttonLock:'dusted',
      hangCharm:'fixedHook', weatherLock:'sunny'},
  5: {moonLock:'toLoft'},
  6: {shapeLock:'ticket',gridLock:'remote',heightLock:'openCurtain',arrowLock:'openCurtain',numberLock:'projected'}
}

function nextHint() {
  // Trace back from the exit through the room doors and the tools still needed.
  // This skips redundant errands if someone solved a puzzle out of order.
  const route = steps.filter(s=>s.type==='go').sort((a,b)=>S[a.at].i-S[b.at].i)
  const goal = route.at(-1)
  if(!goal || f[goal.id])return
  const byId = new Map(steps.map(s=>[s.id,s]))
  const missing = new Map()
  function trace(s) {
    if(!s || f[s.id] || missing.has(s.id))return
    const prevDoor = s.type==='mix' ? null : route[S[s.at].i-1]
    const prereqs = [...s.need, s.tool, ...(s.pair||[]), motions[s.open]?.requires,
      clueRequirements[stage]?.[s.id], prevDoor?.id]
    const pending = prereqs.filter(id=>id && !f[id])
    missing.set(s.id,pending)
    for(const id of pending)trace(byId.get(id))
  }
  trace(goal)

  const available = new Set(inventory())
  const readySteps = steps.filter(s=>missing.get(s.id)?.length===0 &&
    (!s.tool || available.has(s.tool)) && (!s.pair || s.pair.every(id=>available.has(id))))
  // Recommend a combination only when the next use (or chained combination)
  // can follow it immediately. For example, prepare flour before mixing yeast.
  function useful(s) {
    if(s.type!=='mix')return true
    return steps.some(next=>{
      const remaining = missing.get(next.id)
      return remaining?.length===1 && remaining[0]===s.id && useful(next)
    })
  }
  // Preserve authored order among productive choices. If two independent
  // combinations must both precede one use, either may be made first.
  return readySteps.find(useful) || readySteps[0]
}
