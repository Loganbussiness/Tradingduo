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

  // Create lessons with multiple pages (like Duolingo)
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
          pages: [
            {
              title: 'What is a Stock?',
              content: 'A stock represents a share in the ownership of a company. When you buy a stock, you become a partial owner of that company.',
              image: '📈',
            },
            {
              title: 'Why Companies Issue Stocks',
              content: 'Companies issue stocks to raise money for growth without taking on debt. This money can be used for expansion, research, hiring, or other business needs.',
              image: '💰',
            },
            {
              title: 'Your Ownership Stake',
              content: 'If you buy Apple stock, you own a tiny fraction of Apple Inc. You may receive dividends (profit sharing) if the company pays them.',
              image: '🏢',
            },
            {
              title: 'Types of Stocks',
              content: 'Common stocks give voting rights. Preferred stocks have priority for dividends. Growth stocks reinvest profits, while dividend stocks pay out profits.',
              image: '📊',
            },
            {
              title: 'Risk vs Reward',
              content: 'Stocks offer higher potential returns than savings accounts, but also come with higher risk. You can lose money if the stock price drops.',
              image: '⚖️',
            },
            {
              title: 'Key Takeaway',
              content: 'Stocks represent ownership in a company. They offer growth potential but come with risk. Never invest more than you can afford to lose.',
              image: '🎯',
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
          pages: [
            {
              title: 'Regular Trading Hours',
              content: 'The US stock market is open Monday through Friday, 9:30 AM to 4:00 PM Eastern Time. This is when most trading volume occurs.',
              image: '🕐',
            },
            {
              title: 'Pre-Market Trading',
              content: 'Pre-market runs from 4:00 AM to 9:30 AM ET. Volume is lower and prices can be more volatile during this time.',
              image: '🌅',
            },
            {
              title: 'After-Hours Trading',
              content: 'After-hours runs from 4:00 PM to 8:00 PM ET. Important news often breaks during this time, causing big price moves.',
              image: '🌙',
            },
            {
              title: 'Market Holidays',
              content: 'The market is closed on major holidays like New Year\'s Day, Independence Day, Thanksgiving, and Christmas.',
              image: '🎄',
            },
            {
              title: 'Why Stick to Regular Hours?',
              content: 'Pre-market and after-hours have lower volume and higher volatility. Beginners should trade during regular hours.',
              image: '⚠️',
            },
            {
              title: 'Key Takeaway',
              content: 'Trade during regular hours (9:30 AM - 4:00 PM ET) for the best liquidity and price discovery.',
              image: '🎯',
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
          pages: [
            {
              title: 'Market Orders',
              content: 'A market order executes immediately at the current market price. It guarantees execution but not price.',
              image: '⚡',
            },
            {
              title: 'Limit Orders',
              content: 'A limit order only executes at a specific price or better. It guarantees price but not execution.',
              image: '🎚',
            },
            {
              title: 'Stop Orders',
              content: 'A stop order becomes a market order when a specified price is reached. Stop-loss orders protect against losses.',
              image: '🛑',
            },
            {
              title: 'Order Duration',
              content: 'Day orders expire at end of day. GTC orders remain active until filled. FOK orders must execute immediately or cancel.',
              image: '⏰',
            },
            {
              title: 'Market Order Example',
              content: 'You buy at market price - you get filled immediately but might get a worse price due to slippage.',
              image: '📉',
            },
            {
              title: 'Key Takeaway',
              content: 'Market orders guarantee execution, limit orders guarantee price. Choose based on your priority.',
              image: '🎯',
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
          pages: [
            {
              title: 'Candlestick Basics',
              content: 'Each candlestick shows the open, high, low, and close price. The body shows the range between open and close.',
              image: '🕯️',
            },
            {
              title: 'Green Candles',
              content: 'Green means price closed higher than it opened (bullish). The bottom is the open, top is the close.',
              image: '🟢',
            },
            {
              title: 'Red Candles',
              content: 'Red means price closed lower than it opened (bearish). The top is the open, bottom is the close.',
              image: '🔴',
            },
            {
              title: 'Reading Price Action',
              content: 'Long candles show strong momentum. Short candles show indecision. Long wicks show price rejection.',
              image: '📊',
            },
            {
              title: 'Chart Patterns',
              content: 'Dojis, hammers, and engulfing candles can signal potential reversals. Always confirm with other indicators.',
              image: '🔍',
            },
            {
              title: 'Key Takeaway',
              content: 'Candlesticks tell the story of price action. Learn to read them to understand market sentiment.',
              image: '🎯',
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
          pages: [
            {
              title: 'What are Moving Averages?',
              content: 'Moving averages smooth out price data to identify trends by calculating average prices over time.',
              image: '📈',
            },
            {
              title: 'Simple Moving Average (SMA)',
              content: 'SMA gives equal weight to all periods. A 50-day SMA averages the last 50 closing prices.',
              image: '📊',
            },
            {
              title: 'Exponential Moving Average (EMA)',
              content: 'EMA gives more weight to recent prices, making it faster to react to price changes.',
              image: '⚡',
            },
            {
              title: 'Golden Cross',
              content: 'When a shorter MA crosses above a longer MA, it signals a bullish trend (golden cross).',
              image: '✨',
            },
            {
              title: 'Death Cross',
              content: 'When a shorter MA crosses below a longer MA, it signals a bearish trend (death cross).',
              image: '💀',
            },
            {
              title: 'Key Takeaway',
              content: 'Use multiple MAs together (20, 50, 200-day) for trend confirmation and signals.',
              image: '🎯',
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
          pages: [
            {
              title: 'What is Support?',
              content: 'Support is a price level where buying pressure prevents further decline. It acts like a floor.',
              image: '🛡️',
            },
            {
              title: 'What is Resistance?',
              content: 'Resistance is a price level where selling pressure prevents further advance. It acts like a ceiling.',
              image: '🚧',
            },
            {
              title: 'Role Reversal',
              content: 'When support breaks, it often becomes resistance. When resistance breaks, it often becomes support.',
              image: '🔄',
            },
            {
              title: 'Trading These Levels',
              content: 'Buy near support with stop below it. Sell near resistance with stop above it.',
              image: '💰',
            },
            {
              title: 'False Breakouts',
              content: 'Watch for false breakouts where price briefly breaks a level then reverses, trapping traders.',
              image: '⚠️',
            },
            {
              title: 'Key Takeaway',
              content: 'Support and resistance are key levels where price reacts. Use them for entries and exits.',
              image: '🎯',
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
          pages: [
            {
              title: 'The 1-2% Rule',
              content: 'Never risk more than 1-2% of your account on a single trade. This ensures you can survive losing streaks.',
              image: '📏',
            },
            {
              title: 'Example Calculation',
              content: 'With a $10,000 account, risking 1% means you can lose $100 on a trade. If your stop is $2 away, buy 50 shares.',
              image: '💯',
            },
            {
              title: 'Position Size Formula',
              content: 'Position size = (Account × Risk%) ÷ (Entry - Stop). This ensures consistent risk.',
              image: '🧮',
            },
            {
              title: 'Volatility Matters',
              content: 'More volatile stocks require smaller position sizes to maintain the same risk level.',
              image: '📉',
            },
            {
              title: 'Kelly Criterion',
              content: 'Advanced traders use Kelly Criterion to optimize position size based on win rate and risk-reward.',
              image: '🎲',
            },
            {
              title: 'Key Takeaway',
              content: 'Proper position sizing is crucial for survival. Never risk more than 1-2% per trade.',
              image: '🎯',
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
          pages: [
            {
              title: 'What is a Stop Loss?',
              content: 'A stop loss automatically exits your trade if price moves against you by a specified amount. It\'s your insurance.',
              image: '🛡️',
            },
            {
              title: 'Fixed Stop Loss',
              content: 'Set at a specific price level. Simple and easy to understand.',
              image: '📍',
            },
            {
              title: 'Trailing Stop',
              content: 'Moves with favorable price action to lock in profits while limiting downside.',
              image: '🎢',
            },
            {
              title: 'Where to Place Stops',
              content: 'For long positions, place stops just below support. For shorts, place them just above resistance.',
              image: '🎯',
            },
            {
              title: 'Stop Hunting',
              content: 'Markets sometimes push through obvious stop levels. Consider placing stops slightly outside obvious levels.',
              image: '🎣',
            },
            {
              title: 'Key Takeaway',
              content: 'Never trade without a stop loss. It\'s your most important risk management tool.',
              image: '🎯',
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
          pages: [
            {
              title: 'What is Risk-Reward?',
              content: 'The ratio between your potential loss and potential profit. It determines if your winners can outweigh your losers.',
              image: '⚖️',
            },
            {
              title: '1:3 Example',
              content: 'Risk $1 to make $3. With a 40% win rate: (0.4 × $3) - (0.6 × $1) = $0.60 profit per trade.',
              image: '💰',
            },
            {
              title: 'Minimum Ratio',
              content: 'Aim for at least 1:2 risk-reward. This means your potential profit is at least twice your potential loss.',
              image: '📊',
            },
            {
              title: 'Calculating the Ratio',
              content: 'Risk = Entry - Stop. Reward = Target - Entry. Ratio = Reward ÷ Risk. Calculate before every trade.',
              image: '🧮',
            },
            {
              title: 'Win Rate Matters',
              content: 'Good risk-reward allows profitability even with 40-50% win rates. Poor risk-reward requires extremely high win rates.',
              image: '🎲',
            },
            {
              title: 'Key Takeaway',
              content: 'Always check risk-reward before entering. Never take a trade without a favorable ratio.',
              image: '🎯',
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
          pages: [
            {
              title: 'Fear in Trading',
              content: 'Fear causes traders to sell at the bottom and miss opportunities. It also prevents taking valid signals.',
              image: '😰',
            },
            {
              title: 'Greed in Trading',
              content: 'Greed causes traders to hold winners too long, take excessive risks, and overtrade after winning streaks.',
              image: '😈',
            },
            {
              title: 'Emotional Triggers',
              content: 'Common triggers: losing streaks (fear), winning streaks (greed), missing moves (FOMO), market news.',
              image: '⚡',
            },
            {
              title: 'Following Your Plan',
              content: 'The market doesn\'t care about your feelings. Stick to your written trading plan regardless of emotions.',
              image: '📋',
            },
            {
              title: 'Controlling Emotions',
              content: 'Keep a trading journal. Take breaks after big wins or losses. Remove yourself from the screen when emotional.',
              image: '🧘',
            },
            {
              title: 'Key Takeaway',
              content: 'Successful trading requires controlling emotions. Follow your plan, not your feelings.',
              image: '🎯',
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
          pages: [
            {
              title: 'What is FOMO?',
              content: 'The fear of missing out causes traders to chase prices after big moves. They buy at the top instead of waiting for setups.',
              image: '😱',
            },
            {
              title: 'Why It\'s Dangerous',
              content: 'Chasing price often leads to buying at the top, just before a reversal. Smart money has often already taken profits.',
              image: '📉',
            },
            {
              title: 'FOMO Example',
              content: 'Stock jumps 20% on news. You buy at the high. Next day it drops 10% as early buyers take profits. You\'re now down.',
              image: '💸',
            },
            {
              title: 'Overcoming FOMO',
              content: 'Accept that you\'ll miss some moves. Focus on your own plan. There will always be another opportunity.',
              image: '🧘',
            },
            {
              title: 'Social Media Impact',
              content: 'Social media amplifies FOMO by showing only winners. Remember: people rarely post their losers.',
              image: '📱',
            },
            {
              title: 'Key Takeaway',
              content: 'Don\'t chase price. Wait for proper setups. Missing a move is better than losing money chasing it.',
              image: '🎯',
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
          pages: [
            {
              title: 'Plan Components',
              content: 'Entry rules, exit rules, position sizing, risk management, timeframes, markets, and daily routines.',
              image: '📋',
            },
            {
              title: 'Entry Rules',
              content: 'Specific conditions for entering: chart patterns, indicator signals, time of day, market conditions, confirmation.',
              image: '🎯',
            },
            {
              title: 'Exit Rules',
              content: 'Take profit targets, stop loss placement, trailing stops, time-based exits, early exit conditions.',
              image: '🚪',
            },
            {
              title: 'Writing It Down',
              content: 'A plan you do not follow is useless. Write it down and follow it consistently to avoid emotional decisions.',
              image: '✍️',
            },
            {
              title: 'Review and Adjust',
              content: 'Review your plan weekly. Adjust based on data, not emotions. But do not abandon it after a few losses.',
              image: '📊',
            },
            {
              title: 'Key Takeaway',
              content: 'A trading plan is your roadmap to success. Follow it consistently and you will improve over time.',
              image: '🎯',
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
          pages: [
            {
              title: 'What is Confluence?',
              content: 'When multiple factors align at the same point: support/resistance, trend, indicators, volume, and timing.',
              image: '🎯',
            },
            {
              title: 'Good Entry Points',
              content: 'Look for confluence at support/resistance with trend confirmation and multiple aligned factors.',
              image: '📍',
            },
            {
              title: 'Entry Example',
              content: 'Price at support + RSI oversold + bullish candle + increasing volume = High probability entry.',
              image: '✨',
            },
            {
              title: 'Exit Strategies',
              content: 'Scale out in parts, move stops to breakeven, let winners run with trailing stops, exit early if setup invalidates.',
              image: '🚪',
            },
            {
              title: 'Predefined Exits',
              content: 'Always know where you will exit (profit target or stop loss) before you enter the trade.',
              image: '🎯',
            },
            {
              title: 'Key Takeaway',
              content: 'Confluence increases success probability. Always enter and exit according to your plan.',
              image: '🎯',
            },
          ],
        },
      },
    }),
  ])

  console.log('Created lessons:', lessons.length)

  // Create multiple quizzes for each lesson
  for (const lesson of lessons) {
    const quizDataArray = getQuizzesForLesson(lesson.id, lesson.title)
    for (const quizData of quizDataArray) {
      await prisma.quiz.create({ data: quizData })
    }
  }

  console.log('Created quizzes for all lessons')

  // Set up lesson prerequisites (linear progression)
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

function getQuizzesForLesson(lessonId: string, lessonTitle: string) {
  const quizMap: Record<string, any[]> = {
    'What is a Stock?': [
      {
        lessonId,
        question: 'What does owning a stock represent?',
        options: ['A loan to the company', 'Ownership in the company', 'A guarantee of profits', 'A savings account'],
        correctAnswer: 1,
        explanation: 'Stocks represent partial ownership in a company.',
        order: 1,
      },
      {
        lessonId,
        question: 'Why do companies issue stocks?',
        options: ['To pay employees', 'To raise capital without debt', 'To buy other companies', 'To reduce taxes'],
        correctAnswer: 1,
        explanation: 'Companies issue stocks to raise capital for growth without taking on debt.',
        order: 2,
      },
      {
        lessonId,
        question: 'What is the main risk of owning stocks?',
        options: ['Fixed returns', 'Company bankruptcy', 'No ownership rights', 'Guaranteed dividends'],
        correctAnswer: 1,
        explanation: 'If a company fails, stockholders may lose their entire investment.',
        order: 3,
      },
    ],
    'Market Hours': [
      {
        lessonId,
        question: 'When is the US stock market open?',
        options: ['24/7', '9:30 AM - 4:00 PM ET, Mon-Fri', '8:00 AM - 5:00 PM ET, Mon-Fri', '10:00 AM - 3:00 PM ET, Mon-Fri'],
        correctAnswer: 1,
        explanation: 'The US stock market operates 9:30 AM to 4:00 PM Eastern Time, Monday through Friday.',
        order: 1,
      },
      {
        lessonId,
        question: 'What characterizes pre-market trading?',
        options: ['Highest volume', 'Lower volume and higher volatility', 'No trading allowed', 'Same as regular hours'],
        correctAnswer: 1,
        explanation: 'Pre-market has lower volume and higher volatility than regular trading hours.',
        order: 2,
      },
      {
        lessonId,
        question: 'Why should beginners avoid after-hours trading?',
        options: ['It\'s not allowed', 'Higher volatility and lower volume', 'Prices are always better', 'No news is released'],
        correctAnswer: 1,
        explanation: 'After-hours trading has higher volatility and lower volume, making it riskier for beginners.',
        order: 3,
      },
    ],
    'Order Types': [
      {
        lessonId,
        question: 'What is a limit order?',
        options: ['An order that executes immediately', 'An order that only executes at a specific price', 'An order that cancels automatically', 'An order for unlimited shares'],
        correctAnswer: 1,
        explanation: 'A limit order only executes at a specified price or better.',
        order: 1,
      },
      {
        lessonId,
        question: 'What does a market order guarantee?',
        options: ['Specific price', 'Execution only', 'Both price and execution', 'Neither price nor execution'],
        correctAnswer: 1,
        explanation: 'Market orders guarantee execution but not the specific price.',
        order: 2,
      },
      {
        lessonId,
        question: 'What is a stop-loss order used for?',
        options: ['To buy more shares', 'To limit potential losses', 'To lock in profits', 'To cancel other orders'],
        correctAnswer: 1,
        explanation: 'Stop-loss orders automatically exit trades to limit potential losses.',
        order: 3,
      },
    ],
    'Reading Charts': [
      {
        lessonId,
        question: 'What does a green candlestick indicate?',
        options: ['Price closed lower than it opened', 'Price closed higher than it opened', 'Price stayed the same', 'The market is closed'],
        correctAnswer: 1,
        explanation: 'A green candle means the closing price was higher than the opening price (bullish).',
        order: 1,
      },
      {
        lessonId,
        question: 'What do candlestick wicks represent?',
        options: ['Trading volume', 'The high and low prices', 'The opening price', 'Market sentiment'],
        correctAnswer: 1,
        explanation: 'Wicks show the high and low prices reached during the time period.',
        order: 2,
      },
      {
        lessonId,
        question: 'What does a long candlestick indicate?',
        options: ['Indecision', 'Strong momentum', 'Market closed', 'No trading occurred'],
        correctAnswer: 1,
        explanation: 'Long candles indicate strong buying or selling momentum.',
        order: 3,
      },
    ],
    'Moving Averages': [
      {
        lessonId,
        question: 'What is the main difference between SMA and EMA?',
        options: ['SMA is faster', 'EMA gives more weight to recent prices', 'There is no difference', 'SMA is only for daily charts'],
        correctAnswer: 1,
        explanation: 'EMA (Exponential Moving Average) gives more weight to recent prices, making it more responsive.',
        order: 1,
      },
      {
        lessonId,
        question: 'What is a golden cross?',
        options: ['Short MA crosses below long MA', 'Short MA crosses above long MA', 'Price crosses MA', 'MA becomes flat'],
        correctAnswer: 1,
        explanation: 'A golden cross occurs when a shorter MA crosses above a longer MA, signaling a bullish trend.',
        order: 2,
      },
      {
        lessonId,
        question: 'Which MA period is commonly used for long-term trends?',
        options: ['10-day', '20-day', '50-day', '200-day'],
        correctAnswer: 3,
        explanation: 'The 200-day MA is commonly used to identify long-term trends.',
        order: 3,
      },
    ],
    'Support and Resistance': [
      {
        lessonId,
        question: 'What happens when support breaks?',
        options: ['Price always goes up', 'It often becomes resistance', 'Nothing changes', 'The market closes'],
        correctAnswer: 1,
        explanation: 'When support breaks, that level often becomes resistance in the future.',
        order: 1,
      },
      {
        lessonId,
        question: 'What makes a support level stronger?',
        options: ['Being tested once', 'Being tested multiple times', 'Being at round numbers only', 'Being in an uptrend'],
        correctAnswer: 1,
        explanation: 'The more times a level is tested, the stronger it becomes.',
        order: 2,
      },
      {
        lessonId,
        question: 'What is a false breakout?',
        options: ['Price breaks through and continues', 'Price briefly breaks through then reverses', 'Price never reaches the level', 'Volume is extremely high'],
        correctAnswer: 1,
        explanation: 'A false breakout occurs when price briefly breaks a level then reverses, trapping traders.',
        order: 3,
      },
    ],
    'Position Sizing': [
      {
        lessonId,
        question: 'What is the recommended maximum risk per trade?',
        options: ['10-20%', '1-2%', '50%', '100%'],
        correctAnswer: 1,
        explanation: 'The 1-2% rule suggests risking no more than 1-2% of your account on a single trade.',
        order: 1,
      },
      {
        lessonId,
        question: 'With a $10,000 account, what is 1% risk?',
        options: ['$10', '$100', '$1,000', '$5,000'],
        correctAnswer: 1,
        explanation: '1% of $10,000 is $100.',
        order: 2,
      },
      {
        lessonId,
        question: 'Why is position sizing important?',
        options: ['To maximize profits', 'To control risk and survive losing streaks', 'To trade more frequently', 'To avoid paying fees'],
        correctAnswer: 1,
        explanation: 'Proper position sizing controls risk and helps you survive inevitable losing streaks.',
        order: 3,
      },
    ],
    'Stop Losses': [
      {
        lessonId,
        question: 'What is the purpose of a stop loss?',
        options: ['To lock in profits', 'To limit potential losses', 'To increase position size', 'To buy more shares'],
        correctAnswer: 1,
        explanation: 'Stop losses automatically exit trades to limit potential losses.',
        order: 1,
      },
      {
        lessonId,
        question: 'Where should you place a stop loss for a long position?',
        options: ['Above the entry price', 'Below the entry price', 'At the entry price', 'At the target price'],
        correctAnswer: 1,
        explanation: 'For long positions, place stop losses below the entry price to limit downside.',
        order: 2,
      },
      {
        lessonId,
        question: 'What is a trailing stop?',
        options: ['Fixed stop loss', 'Stop that moves with favorable price moves', 'Stop at break-even only', 'No stop loss'],
        correctAnswer: 1,
        explanation: 'A trailing stop moves with favorable price moves to lock in profits while limiting downside.',
        order: 3,
      },
    ],
    'Risk-Reward Ratio': [
      {
        lessonId,
        question: 'What does a 1:3 risk-reward ratio mean?',
        options: ['Risk $3 to make $1', 'Risk $1 to make $3', 'Risk $1 to make $1', 'Risk $10 to make $3'],
        correctAnswer: 1,
        explanation: 'A 1:3 ratio means you risk $1 to potentially make $3.',
        order: 1,
      },
      {
        lessonId,
        question: 'What is the minimum recommended risk-reward ratio?',
        options: ['1:1', '1:2', '1:10', '10:1'],
        correctAnswer: 1,
        explanation: 'Aim for at least 1:2 risk-reward to ensure wins outweigh losses over time.',
        order: 2,
      },
      {
        lessonId,
        question: 'Why is risk-reward important?',
        options: ['To win every trade', 'To be profitable even with a low win rate', 'To trade more frequently', 'To avoid stop losses'],
        correctAnswer: 1,
        explanation: 'Good risk-reward allows profitability even with a 40-50% win rate.',
        order: 3,
      },
    ],
    'Fear and Greed': [
      {
        lessonId,
        question: 'What does FOMO stand for?',
        options: ['Find Opportunity Make Orders', 'Fear Of Missing Out', 'Focus On Market Options', 'Future Of Money Online'],
        correctAnswer: 1,
        explanation: 'FOMO stands for Fear Of Missing Out, a common psychological trap in trading.',
        order: 1,
      },
      {
        lessonId,
        question: 'What emotion causes traders to sell at the bottom?',
        options: ['Greed', 'Fear', 'Hope', 'Confidence'],
        correctAnswer: 1,
        explanation: 'Fear causes traders to panic sell at bottoms, missing the recovery.',
        order: 2,
      },
      {
        lessonId,
        question: 'What is the best way to control emotions in trading?',
        options: ['Trade without a plan', 'Follow a trading plan and risk management', 'Trade more frequently', 'Use larger position sizes'],
        correctAnswer: 1,
        explanation: 'Following a structured trading plan helps control emotional decisions.',
        order: 3,
      },
    ],
    'FOMO': [
      {
        lessonId,
        question: 'Why is chasing price dangerous?',
        options: ['It guarantees profits', 'You often buy at the top', 'It increases volume', 'It reduces risk'],
        correctAnswer: 1,
        explanation: 'Chasing price often leads to buying at the top, just before a reversal.',
        order: 1,
      },
      {
        lessonId,
        question: 'What should you do when you feel FOMO?',
        options: ['Buy immediately', 'Wait for a proper setup', 'Increase position size', 'Trade without a stop loss'],
        correctAnswer: 1,
        explanation: 'Wait for proper setups instead of chasing price due to FOMO.',
        order: 2,
      },
      {
        lessonId,
        question: 'When is FOMO most likely to occur?',
        options: ['During market lows', 'During strong rallies', 'In quiet markets', 'Before market close'],
        correctAnswer: 1,
        explanation: 'FOMO is most common during strong rallies when traders fear missing out on gains.',
        order: 3,
      },
    ],
    'Trading Plans': [
      {
        lessonId,
        question: 'What should a trading plan include?',
        options: ['Only entry rules', 'Entry, exit, position sizing, and risk management', 'Just the stock symbol', 'Only profit targets'],
        correctAnswer: 1,
        explanation: 'A complete trading plan includes entry rules, exit rules, position sizing, and risk management.',
        order: 1,
      },
      {
        lessonId,
        question: 'Why is writing down a trading plan important?',
        options: ['It\'s not necessary', 'To follow it consistently and avoid emotional decisions', 'To show others', 'To remember stocks'],
        correctAnswer: 1,
        explanation: 'Writing down your plan helps you follow it consistently and avoid emotional decisions.',
        order: 2,
      },
      {
        lessonId,
        question: 'What should you do if your trading plan isn\'t working?',
        options: ['Ignore it', 'Increase position sizes', 'Review and adjust it systematically', 'Trade more frequently'],
        correctAnswer: 2,
        explanation: 'Systematically review and adjust your plan rather than abandoning it or doubling down.',
        order: 3,
      },
    ],
    'Entry and Exit Points': [
      {
        lessonId,
        question: 'What is confluence in trading?',
        options: ['Having multiple indicators align', 'Trading only one stock', 'Using only one timeframe', 'Ignoring indicators'],
        correctAnswer: 0,
        explanation: 'Confluence means multiple factors (support, trend, indicators) align at the same point.',
        order: 1,
      },
      {
        lessonId,
        question: 'What makes a good entry point?',
        options: ['Random selection', 'Support/resistance + trend + confirmation', 'Any time the market is open', 'When the price is highest'],
        correctAnswer: 1,
        explanation: 'Good entries occur at support/resistance with trend confirmation and multiple aligned factors.',
        order: 2,
      },
      {
        lessonId,
        question: 'Why have predefined exit points?',
        options: ['They\'re not necessary', 'To take profits and limit losses consistently', 'To exit randomly', 'To hold positions forever'],
        correctAnswer: 1,
        explanation: 'Predefined exits ensure consistent profit-taking and loss-limiting.',
        order: 3,
      },
    ],
  }

  return quizMap[lessonTitle] || [
    {
      lessonId,
      question: 'Test question for this lesson',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswer: 0,
      explanation: 'This is a placeholder explanation.',
      order: 1,
    },
  ]
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
