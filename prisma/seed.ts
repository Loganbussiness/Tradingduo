import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data to prevent duplicates
  await prisma.quizAttempt.deleteMany()
  await prisma.quiz.deleteMany()
  await prisma.lessonProgress.deleteMany()
  await prisma.lessonPrerequisite.deleteMany()
  await prisma.lesson.deleteMany()
  await prisma.userAchievement.deleteMany()
  await prisma.achievement.deleteMany()

  // Create achievements
  const achievements = await Promise.all([
    prisma.achievement.create({
      data: {
        name: 'First Steps',
        description: 'Complete your first lesson',
        icon: '🎯',
        xpReward: 50,
        condition: { type: 'lessons_completed', value: 1 },
      },
    }),
    prisma.achievement.create({
      data: {
        name: 'Week Warrior',
        description: 'Maintain a 7-day streak',
        icon: '🔥',
        xpReward: 100,
        condition: { type: 'streak', value: 7 },
      },
    }),
    prisma.achievement.create({
      data: {
        name: 'Quiz Master',
        description: 'Score 100% on 5 quizzes',
        icon: '🏆',
        xpReward: 150,
        condition: { type: 'perfect_quizzes', value: 5 },
      },
    }),
    prisma.achievement.create({
      data: {
        name: 'Knowledge Seeker',
        description: 'Complete 10 lessons',
        icon: '📚',
        xpReward: 200,
        condition: { type: 'lessons_completed', value: 10 },
      },
    }),
    prisma.achievement.create({
      data: {
        name: 'Risk Manager',
        description: 'Complete all risk management lessons',
        icon: '🛡️',
        xpReward: 300,
        condition: { type: 'category_completed', value: 'risk' },
      },
    }),
  ])

  console.log('Created achievements:', achievements.length)

  // Create lessons
  const lessons = await Promise.all([
    // Basics Category
    prisma.lesson.create({
      data: {
        title: 'What is a Stock?',
        description: 'Learn the fundamentals of stocks and how they work',
        category: 'basics',
        difficulty: 1,
        order: 1,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Introduction to Stocks',
              content: 'A stock represents a share in the ownership of a company. When you buy a stock, you become a partial owner of that company.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'If you buy 1 share of Apple stock, you own a tiny fraction of Apple Inc.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Stocks can increase or decrease in value based on company performance and market conditions.',
            },
          ],
        },
      },
    }),
    prisma.lesson.create({
      data: {
        title: 'Market Hours',
        description: 'Understand when stock markets are open for trading',
        category: 'basics',
        difficulty: 1,
        order: 2,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Trading Hours',
              content: 'The US stock market is open Monday through Friday, 9:30 AM to 4:00 PM Eastern Time.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Pre-market and after-hours trading exist but have lower volume and higher volatility.',
            },
          ],
        },
      },
    }),
    prisma.lesson.create({
      data: {
        title: 'Order Types',
        description: 'Learn about market orders, limit orders, and more',
        category: 'basics',
        difficulty: 2,
        order: 3,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Market Orders',
              content: 'A market order executes immediately at the current market price.',
            },
            {
              type: 'text',
              title: 'Limit Orders',
              content: 'A limit order only executes at a specific price or better.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'If you set a limit buy order at $50, it will only execute if the price drops to $50 or below.',
            },
          ],
        },
      },
    }),

    // Technical Analysis Category
    prisma.lesson.create({
      data: {
        title: 'Reading Charts',
        description: 'Learn to read candlestick charts and price action',
        category: 'technical',
        difficulty: 2,
        order: 4,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Candlestick Basics',
              content: 'Each candlestick shows the open, high, low, and close price for a time period.',
            },
            {
              type: 'key-point',
              title: 'Green Candle',
              content: 'Price closed higher than it opened (bullish).',
            },
            {
              type: 'key-point',
              title: 'Red Candle',
              content: 'Price closed lower than it opened (bearish).',
            },
          ],
        },
      },
    }),
    prisma.lesson.create({
      data: {
        title: 'Moving Averages',
        description: 'Understand simple and exponential moving averages',
        category: 'technical',
        difficulty: 3,
        order: 5,
        content: {
          sections: [
            {
              type: 'text',
              title: 'What are Moving Averages?',
              content: 'Moving averages smooth out price data to identify trends.',
            },
            {
              type: 'text',
              title: 'SMA vs EMA',
              content: 'Simple Moving Average (SMA) gives equal weight to all periods. Exponential Moving Average (EMA) gives more weight to recent prices.',
            },
          ],
        },
      },
    }),
    prisma.lesson.create({
      data: {
        title: 'Support and Resistance',
        description: 'Identify key price levels where price tends to react',
        category: 'technical',
        difficulty: 3,
        order: 6,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Support',
              content: 'A price level where buying pressure is strong enough to prevent further decline.',
            },
            {
              type: 'text',
              title: 'Resistance',
              content: 'A price level where selling pressure is strong enough to prevent further advance.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'When support breaks, it often becomes resistance and vice versa.',
            },
          ],
        },
      },
    }),

    // Risk Management Category
    prisma.lesson.create({
      data: {
        title: 'Position Sizing',
        description: 'Learn how much to risk on each trade',
        category: 'risk',
        difficulty: 2,
        order: 7,
        content: {
          sections: [
            {
              type: 'text',
              title: 'The 1-2% Rule',
              content: 'Never risk more than 1-2% of your account on a single trade.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'With a $10,000 account, risking 1% means you can lose $100 on a trade.',
            },
          ],
        },
      },
    }),
    prisma.lesson.create({
      data: {
        title: 'Stop Losses',
        description: 'Protect your capital with stop loss orders',
        category: 'risk',
        difficulty: 2,
        order: 8,
        content: {
          sections: [
            {
              type: 'text',
              title: 'What is a Stop Loss?',
              content: 'A stop loss automatically exits your trade if price moves against you by a specified amount.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Stop losses are essential for risk management. Never trade without one.',
            },
          ],
        },
      },
    }),
    prisma.lesson.create({
      data: {
        title: 'Risk-Reward Ratio',
        description: 'Understand the importance of favorable risk-reward ratios',
        category: 'risk',
        difficulty: 3,
        order: 9,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Risk-Reward Ratio',
              content: 'The ratio between your potential loss and potential profit on a trade.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'A 1:3 risk-reward means you risk $1 to make $3.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Aim for risk-reward ratios of at least 1:2 or better.',
            },
          ],
        },
      },
    }),

    // Market Psychology Category
    prisma.lesson.create({
      data: {
        title: 'Fear and Greed',
        description: 'Understand how emotions affect trading decisions',
        category: 'psychology',
        difficulty: 2,
        order: 10,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Fear',
              content: 'Fear causes traders to sell at the bottom and miss opportunities.',
            },
            {
              type: 'text',
              title: 'Greed',
              content: 'Greed causes traders to hold winners too long and take excessive risks.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Successful trading requires controlling emotions and following a plan.',
            },
          ],
        },
      },
    }),
    prisma.lesson.create({
      data: {
        title: 'FOMO',
        description: 'Avoid the Fear Of Missing Out trap',
        category: 'psychology',
        difficulty: 2,
        order: 11,
        content: {
          sections: [
            {
              type: 'text',
              title: 'What is FOMO?',
              content: 'The fear of missing out causes traders to chase prices after big moves.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Chasing price often leads to buying at the top. Wait for proper setups.',
            },
          ],
        },
      },
    }),

    // Strategy Category
    prisma.lesson.create({
      data: {
        title: 'Trading Plans',
        description: 'Create a structured trading plan',
        category: 'strategy',
        difficulty: 3,
        order: 12,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Components of a Trading Plan',
              content: 'Entry rules, exit rules, position sizing, and risk management rules.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Write down your plan and follow it consistently.',
            },
          ],
        },
      },
    }),
    prisma.lesson.create({
      data: {
        title: 'Entry and Exit Points',
        description: 'Learn to identify optimal trade entries and exits',
        category: 'strategy',
        difficulty: 3,
        order: 13,
        content: {
          sections: [
            {
              type: 'text',
              title: 'Entry Points',
              content: 'Look for confluence of factors: support/resistance, trend, and indicators.',
            },
            {
              type: 'text',
              title: 'Exit Points',
              content: 'Have predefined exit points for both profits and losses.',
            },
          ],
        },
      },
    }),
  ])

  console.log('Created lessons:', lessons.length)

  // Create quizzes for each lesson
  for (const lesson of lessons) {
    const quizData = getQuizForLesson(lesson.id, lesson.title)
    await prisma.quiz.create({ data: quizData })
  }

  console.log('Created quizzes for all lessons')

  // Set up lesson prerequisites (linear progression for basics, then unlock others)
  await prisma.lessonPrerequisite.create({
    data: {
      lessonId: lessons[1].id,
      prerequisiteId: lessons[0].id,
    },
  })
  await prisma.lessonPrerequisite.create({
    data: {
      lessonId: lessons[2].id,
      prerequisiteId: lessons[1].id,
    },
  })

  console.log('Seed completed successfully!')
}

function getQuizForLesson(lessonId: string, lessonTitle: string) {
  const quizMap: Record<string, any> = {
    'What is a Stock?': {
      lessonId,
      question: 'What does owning a stock represent?',
      options: ['A loan to the company', 'Ownership in the company', 'A guarantee of profits', 'A savings account'],
      correctAnswer: 1,
      explanation: 'Stocks represent partial ownership in a company.',
      order: 1,
    },
    'Market Hours': {
      lessonId,
      question: 'When is the US stock market open?',
      options: ['24/7', '9:30 AM - 4:00 PM ET, Mon-Fri', '8:00 AM - 5:00 PM ET, Mon-Fri', '10:00 AM - 3:00 PM ET, Mon-Fri'],
      correctAnswer: 1,
      explanation: 'The US stock market operates 9:30 AM to 4:00 PM Eastern Time, Monday through Friday.',
      order: 1,
    },
    'Order Types': {
      lessonId,
      question: 'What is a limit order?',
      options: ['An order that executes immediately', 'An order that only executes at a specific price', 'An order that cancels automatically', 'An order for unlimited shares'],
      correctAnswer: 1,
      explanation: 'A limit order only executes at a specified price or better.',
      order: 1,
    },
    'Reading Charts': {
      lessonId,
      question: 'What does a green candlestick indicate?',
      options: ['Price closed lower than it opened', 'Price closed higher than it opened', 'Price stayed the same', 'The market is closed'],
      correctAnswer: 1,
      explanation: 'A green candle means the closing price was higher than the opening price (bullish).',
      order: 1,
    },
    'Moving Averages': {
      lessonId,
      question: 'What is the main difference between SMA and EMA?',
      options: ['SMA is faster', 'EMA gives more weight to recent prices', 'SMA is only for daily charts', 'There is no difference'],
      correctAnswer: 1,
      explanation: 'EMA (Exponential Moving Average) gives more weight to recent prices, making it more responsive.',
      order: 1,
    },
    'Support and Resistance': {
      lessonId,
      question: 'What happens when support breaks?',
      options: ['Price always goes up', 'It often becomes resistance', 'Nothing changes', 'The market closes'],
      correctAnswer: 1,
      explanation: 'When support breaks, that level often becomes resistance in the future.',
      order: 1,
    },
    'Position Sizing': {
      lessonId,
      question: 'What is the recommended maximum risk per trade?',
      options: ['10-20%', '1-2%', '50%', '100%'],
      correctAnswer: 1,
      explanation: 'The 1-2% rule suggests risking no more than 1-2% of your account on a single trade.',
      order: 1,
    },
    'Stop Losses': {
      lessonId,
      question: 'What is the purpose of a stop loss?',
      options: ['To lock in profits', 'To limit potential losses', 'To increase position size', 'To buy more shares'],
      correctAnswer: 1,
      explanation: 'Stop losses automatically exit trades to limit potential losses.',
      order: 1,
    },
    'Risk-Reward Ratio': {
      lessonId,
      question: 'What does a 1:3 risk-reward ratio mean?',
      options: ['Risk $3 to make $1', 'Risk $1 to make $3', 'Risk $1 to make $1', 'Risk $10 to make $3'],
      correctAnswer: 1,
      explanation: 'A 1:3 ratio means you risk $1 to potentially make $3.',
      order: 1,
    },
    'Fear and Greed': {
      lessonId,
      question: 'What does FOMO stand for?',
      options: ['Find Opportunity Make Orders', 'Fear Of Missing Out', 'Focus On Market Options', 'Future Of Money Online'],
      correctAnswer: 1,
      explanation: 'FOMO stands for Fear Of Missing Out, a common psychological trap in trading.',
      order: 1,
    },
    'FOMO': {
      lessonId,
      question: 'Why is chasing price dangerous?',
      options: ['It guarantees profits', 'You often buy at the top', 'It increases volume', 'It reduces risk'],
      correctAnswer: 1,
      explanation: 'Chasing price often leads to buying at the top, just before a reversal.',
      order: 1,
    },
    'Trading Plans': {
      lessonId,
      question: 'What should a trading plan include?',
      options: ['Only entry rules', 'Entry, exit, position sizing, and risk management', 'Just the stock symbol', 'Only profit targets'],
      correctAnswer: 1,
      explanation: 'A complete trading plan includes entry rules, exit rules, position sizing, and risk management.',
      order: 1,
    },
    'Entry and Exit Points': {
      lessonId,
      question: 'What is confluence in trading?',
      options: ['Having multiple indicators align', 'Trading only one stock', 'Using only one timeframe', 'Ignoring indicators'],
      correctAnswer: 1,
      explanation: 'Confluence means multiple factors (support, trend, indicators) align at the same point.',
      order: 1,
    },
  }

  return quizMap[lessonTitle] || {
    lessonId,
    question: 'Test question for this lesson',
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctAnswer: 0,
    explanation: 'This is a placeholder explanation.',
    order: 1,
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
