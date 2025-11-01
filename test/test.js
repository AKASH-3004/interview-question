const { mergeTimeRanges } = require('../src/mergeTimeRanges');

const runTests = () => {
  const cases = [
    {
      input: {
        ranges: [
          [1000, 2000],
          [2500, 4000],
          [3900, 4100],
          [8000, 9000],
          [9050, 9500]
        ],
        threshold: 200
      },
      expected: [
        [1000, 2000],
        [2500, 4100],
        [8000, 9500]
      ]
    },
    {
      input: {
        ranges: [
          [0, 10],
          [15, 20],
          [25, 30]
        ],
        threshold: 4
      },
      expected: [
        [0, 10],
        [15, 20],
        [25, 30]
      ]
    },
    {
      input: {
        ranges: [
          [0, 10],
          [12, 15],
          [17, 25],
          [27, 35]
        ],
        threshold: 3
      },
      expected: [
        [0, 35]
      ]
    }
  ];

  cases.forEach(({ input, expected }, index) => {
    const result = mergeTimeRanges(input.ranges, input.threshold);
    const passed = JSON.stringify(result) === JSON.stringify(expected);
    console.log(`Test ${index + 1}: ${passed ? '✅ Passed' : '❌ Failed'}`);
    if (!passed) {
      console.log('Expected:', expected);
      console.log('Got     :', result);
    }
  });
};

runTests();
