const INPUT_BUTTONS = `

`.trim()

const removeBrackets = (value: string) => value.replace("[", "",).replace("]", "")
// FIXME: this does not work properly
const convertOctal = (curr: string): string => {
  if (curr === "") return "0"
  return Number(curr).toString(8)
}
const operations = {
  isInsertValue: (value: string) => /\[\d+\]/.test(value),
  insertValue: (curr: string, button: string) => `${curr}${removeBrackets(button)}`,
  isMultiply: (value: string) => /\[\*\d+]/.test(value),
  multiple: (curr: string, button: string) => `${Number(curr) * Number(removeBrackets(button).replace("*",""))}`,
  isDivide: (value: string) => /\[\/\d+\]/.test(value),
  divide: (curr: string, button: string) => `${Math.floor(Number(curr) / Number(removeBrackets(button).replace("/", "")))}`,
  isReplace: (value: string) => /\[\d+->\d+\]/.test(value),
  replace: (curr: string, button: string) => curr.replaceAll(removeBrackets(button).split("->")[0], removeBrackets(button).split("->")[1]),
  isOct: (value: string) => /\[oct\]/.test(value),
  oct: (curr: string, button: string) => convertOctal(curr),
  isBksp: (value: string) => /\[bksp\]/.test(value),
  bksp: (curr: string, button: string) => curr.length === 1 ? "0" : curr.slice(0, curr.length-1)
}
// This should be implemented in a scaleable way but this is a simple calculator
const performOperation = (curr:string, button: string) => {
  // console.log(`Perform operation on curr:${curr} button:${JSON.stringify({ button })}`)
  if (operations.isBksp(button)) {
    return operations.bksp(curr, button)
  } else if (operations.isInsertValue(button)) {
    return operations.insertValue(curr, button)
  } else if (operations.isMultiply(button)) {
    return operations.multiple(curr, button)
  } else if (operations.isDivide(button)) {
    return operations.divide(curr, button)
  } else if (operations.isReplace(button)) {
    return operations.replace(curr, button)
  } else if (operations.isOct(button)) {
    return operations.oct(curr, button)
  } else {
    throw new Error(`Not implemented. curr:${curr}, button:${button}`)
  }
}
const performOperations = (_curr: string, buttons: string) => {
  // console.log(`performOperations curr:${_curr} buttons:${buttons}`)
  let curr = _curr
  for (const button of buttons.split(" ")) {
    let pastCurr = curr
    curr = performOperation(curr, button)
    if(curr.toString().length > 4) {
      console.log(`INVALID OPERATION: ${button} led to value ${curr}`)
      curr = pastCurr
    }
  }
  // console.log(`PerformOperation returned ${curr} from ${buttons}`)
  return curr
}
// performOperations("", "[9] [oct] [bksp]")

// Now we know the basic operations work, lets generate a test list of all valid combos
const generatePermutations = (allButtons: string[]): string[] => {
  let permutations = new Set()
  for (let x=0; x < allButtons.length; x++) {
    const firstButton = allButtons[x]
    for (let y=0; y < allButtons.length; y++) {
      const secondButton = allButtons[y]
      for (let z=0; z < allButtons.length; z++) {
        const thirdButton = allButtons[z]
        
        permutations.add(firstButton)
        permutations.add(`${firstButton} ${secondButton}`)
        permutations.add(`${firstButton} ${secondButton} ${thirdButton}`)
      }
    }
  }
  return Array.from(permutations) as string[]
}

// Assumptions: list must start with an insertValue command
const generatePossibleButtonCombinations = (inputButtons: string) => {
  const allButtons = inputButtons.split(" ")
  const availableStartingButtons = allButtons.filter(button => operations.isInsertValue(button) || operations.isReplace(button) || operations.isDivide(button))
  const allPossibleButtonPresses = generatePermutations(allButtons)
  const validPossibleButtonPresses = allPossibleButtonPresses.filter(possible => availableStartingButtons.some(validStartingButton => possible.startsWith(validStartingButton)))
  
  return validPossibleButtonPresses
}

const test = () => {
  // const outputNumberStr = performOperations("0", "[0->9] [4] [bksp]")
  // console.log(outputNumberStr)
  // return
  // return
  const permutations = generatePossibleButtonCombinations("[*6] [4] [oct] [7] [bksp] [*9] [1->9] [/2] [0->9]")
  let permutationResults = new Map<number, string>()
  permutationResults.set(0, "")
  for (const perm of permutations) {
    const outputNumberStr = performOperations("0", perm)
    const outputNumber = Number(outputNumberStr)
    if (Number.isNaN(outputNumber) || !Number.isFinite(outputNumber)) {
      console.log(`Permutation ${perm} resulted in an invalid integer ${outputNumberStr}`)
      continue
    }
    if (!permutationResults.has(outputNumber)) {
      permutationResults.set(outputNumber, perm)
    }
  }
  let runningTotal = 0
  const entries = [...permutationResults.entries()].sort((a, b) => a[0] - b[0])
  for(const [key, value] of entries) {
    console.log(`${key}: ${value.replaceAll(" ", "")}`)
    runningTotal += key
  }
  console.log(`Running total: ${runningTotal}`)
}


test()
// console.log(operations.isInsertValue.test("[9]"))
