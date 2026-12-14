const INPUT_SEED = `vgbkdrqc`
const PASSWORD_START = 100000000000000 + 1279
const PASSWORD_LENGTH = 16

const compute = () => {
  let computed = INPUT_SEED
  console.log(`Starting with value <${computed}>`)
  let index = 0, round = 1
  while (computed.length <= PASSWORD_START + PASSWORD_LENGTH) {
    // console.log(`Starting with value <${computed}>`)
    // get letters at index
    const slice = computed.slice(index, index + round)
    // console.log(`Sliced at [${index}:${round}] to ${slice}`)

    for (let i = slice.length - 1; i >= 0; i--) {
      // console.log(`\tAdding slice ${slice[i]}`)
      computed += slice[i]
    }
    
    round++
    index++
    console.log("Compelted round " + round)
  }
  console.log(`Generated string ${computed}`)
  
  const generatedPassword = computed.slice(PASSWORD_START - 1, PASSWORD_START + PASSWORD_LENGTH - 1)
  console.log(`Generated password ${generatedPassword}`)
}

const computeLLM = () => {
  const seedLength = INPUT_SEED.length
  const start = PASSWORD_START - 1
  const triangular = (n) => (n * (n + 1)) / 2

  const charAt = (position) => {
    let p = position
    while (p >= seedLength) {
      const s = p - seedLength
      let round = Math.floor((Math.sqrt(8 * s + 1) + 1) / 2)
      while (triangular(round) <= s) round++
      while (triangular(round - 1) > s) round--
      const k = s - triangular(round - 1)
      p = 2 * round - 2 - k
    }
    return INPUT_SEED[p]
  }

  let generatedPassword = ""
  for (let i = 0; i < PASSWORD_LENGTH; i++) {
    generatedPassword += charAt(start + i)
  }
  console.log(`Generated password ${generatedPassword}`)
}

computeLLM()
