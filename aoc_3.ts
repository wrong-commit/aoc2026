
// const input =
//   [
//     ["#", ".", ".", ".", "#",],
//     [".", ".", ".", ".", ".",],
//     [".", ".", ".", ".", ".",],
//     [".", ".", ".", ".", ".",],
//     ["#", ".", ".", ".", "#",],
//   ]

const input = `
.#...
....#
.....
#....
...#.
`.trim().split("\n").map(line => line.split(""))

const isTree = (value: string) => value === "#"

const isSquareCornersAllTrees = (input: string[][], squares: number[][]) => {
  return squares.every(([x,y]) => isTree(input[x][y]))
}
const checkForMatchingSquares = (input: string[][], row: number) => {
  let matchedCorners = []

  const width = input[0].join("").length
  const height = input[0].length
  // Assumption: all cells are spaced the same distance as squares instead of rectangles

  // Search sideways for matching trees
  const treeIndexesInRow = input[row].map((value, index) => isTree(value) ? index : undefined).filter(x => x !== undefined) as number[]

  // For every tree index in the row, check if there is a matching square the equal distance away on rows

  for (const treeIdx of treeIndexesInRow) {
    // console.log(`Found tree at [${row}:${treeIdx}]`)
    // Now generate squares based on this single point in all directions and search them? No.
    // Instead, lets find all matching pairs in the top row, then we can check bottom more effectively
    for (const maybeMatchingTree of treeIndexesInRow) {
      if (treeIdx === maybeMatchingTree) { continue; console.log("Not matching tree against itself"); continue }
      const distanceBetweenTrees = maybeMatchingTree - treeIdx
      // Now calculate squares in all directions away from this pair
      console.log(`Distance between trees is ${distanceBetweenTrees}`)
      // Now what rows do we check?
      const currentTrees: [number, number][] = [[row, treeIdx], [row, maybeMatchingTree]]
      // Check both negative and positive for y coordinates
      for (const delta of [distanceBetweenTrees]) {
        const otherCorners = [[row + delta, treeIdx], [row + delta, maybeMatchingTree]]
        const allCorners = [...currentTrees, ...otherCorners]

        if (allCorners.some(([x, y]) => x < 0 || x >= width || y < 0 || y >= height)) {
          console.log(`Invalid coordinates, too big/small: ${JSON.stringify(allCorners)}`)
          continue
        }
        // console.log(`Checking for square at ${JSON.stringify(allCorners)}`)
          if (isSquareCornersAllTrees(input, allCorners)) {
          console.log(`Found square at ${JSON.stringify(allCorners)}`)
          matchedCorners.push(allCorners)
        }
      }
    }

  }
  return matchedCorners
}

const count = (input: string[][]) => {
  let allMatchingSquares: any[] = []
  const width = input[0].join("").length
  const height = input[0].length
  console.log(`Width: ${width}, Height: ${height}`)

  for (let h = 0; h < height; h++) {
    const row = input[h]
    console.log(`Parsing row: ${row.join("")}`)
    const matchingSquares = checkForMatchingSquares(input, h)
    for (const square of matchingSquares) {
      const isDuplicate = allMatchingSquares.some(existing =>
        existing.length === square.length &&
        square.every(([x, y]) => existing.some(([x2, y2]: number[]) => x2 === x && y2 === y))
      )
      if (isDuplicate) {
        console.log(`Skipping duplicate square ${JSON.stringify(square)}`)
        continue
      }
      console.log(`ADDED SQUARE ${JSON.stringify(square)}`)
      allMatchingSquares.push(square)
    }
  }
  console.log(`Total squares: ${JSON.stringify(allMatchingSquares)}`)
  console.log(`Total number of squares: ${allMatchingSquares.length}`)
}

count(input)