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
              content: 'Think of a stock like buying a tiny piece of a company. When you buy a stock, you become a part-owner of that business. If the company does well, your stock becomes more valuable.',
              image: '📈',
            },
            {
              title: 'Real-World Example',
              content: 'Imagine Apple makes iPhones. If you buy Apple stock, you own a tiny fraction of Apple. When more people buy iPhones, Apple makes more money, and your stock becomes worth more.',
              image: '🍎',
            },
            {
              title: 'Why Companies Sell Stocks',
              content: 'Companies sell stocks to raise money. Instead of borrowing from a bank (which they have to pay back), they sell pieces of ownership to investors.',
              image: '💰',
            },
            {
              title: 'How You Make Money',
              content: 'You make money in two ways: 1) The stock price goes up (you sell for more than you bought), or 2) The company pays you dividends (a share of profits).',
              image: '💵',
            },
            {
              title: 'The Risk',
              content: 'Stocks can also lose value. If the company struggles, your stock becomes worth less. You might lose some or all of your investment. Never invest money you can\'t afford to lose.',
              image: '⚠️',
            },
            {
              title: 'Key Takeaway',
              content: 'Stocks = ownership in a company. You profit when the company succeeds. Always understand the risk before investing.',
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
              title: 'When Can You Trade?',
              content: 'The US stock market is only open on weekdays, Monday through Friday, from 9:30 AM to 4:00 PM Eastern Time. Outside these hours, regular trading doesn\'t happen.',
              image: '🕐',
            },
            {
              title: 'What is Pre-Market?',
              content: 'Before regular hours (4:00 AM to 9:30 AM), some trading happens called "pre-market." Fewer people are trading, so prices can jump around unpredictably.',
              image: '🌅',
            },
            {
              title: 'What is After-Hours?',
              content: 'After the market closes (4:00 PM to 8:00 PM), "after-hours" trading happens. Big news often comes out now, causing prices to move dramatically.',
              image: '🌙',
            },
            {
              title: 'Why Stick to Regular Hours?',
              content: 'Regular hours have the most traders, meaning you\'ll get fair prices. Pre-market and after-hours have fewer traders, making it easier to get bad prices.',
              image: '⚠️',
            },
            {
              title: 'Market Holidays',
              content: 'The market is closed on holidays like New Year\'s Day, July 4th, Thanksgiving, and Christmas. Always check the calendar before planning to trade.',
              image: '🎄',
            },
            {
              title: 'Key Takeaway',
              content: 'Trade during regular hours (9:30 AM - 4:00 PM) for the best prices. Avoid pre-market and after-hours as a beginner.',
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
              title: 'Market Order Explained',
              content: 'A market order means "buy it now at whatever price." You\'ll definitely get the stock, but you might pay more than you expected if the price suddenly jumps.',
              image: '⚡',
            },
            {
              title: 'When to Use Market Orders',
              content: 'Use market orders when you want to buy immediately and don\'t care about the exact price. Good for fast-moving stocks where getting in quickly matters.',
              image: '🏃',
            },
            {
              title: 'Limit Order Explained',
              content: 'A limit order means "I\'ll only buy at this price or lower." You set your maximum price. If the stock is more expensive, your order won\'t execute.',
              image: '🎚',
            },
            {
              title: 'When to Use Limit Orders',
              content: 'Use limit orders when you want to control exactly how much you pay. You might miss the trade if the price never reaches your target, but you\'ll never overpay.',
              image: '💰',
            },
            {
              title: 'Stop Loss Explained',
              content: 'A stop loss is an automatic sell order. If the stock drops to a certain price, it sells automatically to prevent bigger losses. Think of it as insurance.',
              image: '🛡️',
            },
            {
              title: 'Key Takeaway',
              content: 'Market orders = speed, limit orders = price control, stop loss = protection. Always use stop losses to limit risk.',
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
              title: 'What is a Chart?',
              content: 'A stock chart shows you the price history over time. It tells you what the stock was worth yesterday, last week, last month, so you can see patterns.',
              image: '📊',
            },
            {
              title: 'What is a Candlestick?',
              content: 'Each candlestick shows one time period (like one day). It tells you four things: the starting price, ending price, highest price, and lowest price of that day.',
              image: '🕯️',
            },
            {
              title: 'Green Candle',
              content: 'A green candle means the stock went UP that day. The bottom of the candle is where it started, the top is where it ended.',
              image: '🟢',
            },
            {
              title: 'Red Candle',
              content: 'A red candle means the stock went DOWN that day. The top of the candle is where it started, the bottom is where it ended.',
              image: '🔴',
            },
            {
              title: 'Reading the Story',
              content: 'Long candles show big price moves (strong movement). Short candles show small moves (no one really decided). Wicks show prices that were reached but rejected.',
              image: '📖',
            },
            {
              title: 'Key Takeaway',
              content: 'Candlesticks tell the story of price movement. Green = up, red = down. Use them to understand what buyers and sellers are doing.',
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
              title: 'What is a Moving Average?',
              content: 'A moving average smooths out the wiggles in a stock chart. It shows you the overall trend by calculating the average price over time.',
              image: '📈',
            },
            {
              title: 'Why Use Moving Averages?',
              content: 'Stock prices jump around a lot. Moving averages help you see the real direction - is the stock generally going up or down over time?',
              image: '🔍',
            },
            {
              title: 'Simple Moving Average (SMA)',
              content: 'SMA takes the average of the last X days. A 50-day SMA averages the last 50 days\' prices. It treats all days equally.',
              image: '📊',
            },
            {
              title: 'Exponential Moving Average (EMA)',
              content: 'EMA gives more importance to recent prices. It reacts faster to what\'s happening NOW rather than what happened weeks ago.',
              image: '⚡',
            },
            {
              title: 'How Traders Use Them',
              content: 'If the price is above the moving average, it\'s going up (uptrend). If below, it\'s going down (downtrend). This helps you decide when to buy or sell.',
              image: '🎯',
            },
            {
              title: 'Key Takeaway',
              content: 'Moving averages smooth out price noise to show the real trend. Use them to see if a stock is generally going up or down.',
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
              content: 'Support is like a floor for the stock price. Think of it as a price where buyers keep stepping in and buying, preventing the price from falling further.',
              image: '🛡️',
            },
            {
              title: 'What is Resistance?',
              content: 'Resistance is like a ceiling for the stock price. It\'s a price where sellers keep emerging, preventing the price from going higher.',
              image: '🚧',
            },
            {
              title: 'Why These Levels Matter',
              content: 'If a stock has bounced off $100 three times, traders notice. They\'ll likely buy near $100 again, expecting it to bounce. These become self-fulfilling prophecies.',
              image: '🔮',
            },
            {
              title: 'Trading Support',
              content: 'When price hits support, traders buy. If support breaks (price goes below), the floor is gone and price often drops fast. That\'s why traders set stop losses just below support.',
              image: '💰',
            },
            {
              title: 'Role Reversal',
              content: 'Once support breaks, it often becomes resistance. The price keeps hitting that old level from below but can\'t break through because traders remember it as a "floor."',
              image: '🔄',
            },
            {
              title: 'Key Takeaway',
              content: 'Support = floor, Resistance = ceiling. Buy near support, sell near resistance. These levels work because everyone watches them.',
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
              title: 'What is Position Sizing?',
              content: 'Position sizing means deciding HOW MANY shares to buy. It\'s not about which stock to pick - it\'s about how much money to risk on each trade.',
              image: '📏',
            },
            {
              title: 'The 1-2% Rule',
              content: 'Never risk more than 1-2% of your total money on a single trade. If you have $10,000, never risk more than $100-$200 on one trade.',
              image: '💯',
            },
            {
              title: 'Why This Matters',
              content: 'Even the best traders lose sometimes. If you risk 50% on a trade and lose, you\'re crippled. If you risk 1% and lose, you can easily recover.',
              image: '⚠️',
            },
            {
              title: 'Example',
              content: 'You have $10,000. You want to risk 1% ($100). If your stop loss is $2 per share away, you can buy 50 shares ($100 ÷ $2 = 50).',
              image: '🧮',
            },
            {
              title: 'Adjusting for Volatility',
              content: 'If a stock jumps around a lot (volatile), you need to buy fewer shares to keep your risk at 1%. Calmer stocks let you buy more shares.',
              image: '📉',
            },
            {
              title: 'Key Takeaway',
              content: 'Position sizing controls risk. Never risk more than 1-2% per trade. This is how you survive losing streaks.',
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
              content: 'A stop loss is an automatic sell order. You tell your broker "if the stock drops to $95, sell it automatically." It\'s like an insurance policy against big losses.',
              image: '🛡️',
            },
            {
              title: 'Why You Need It',
              content: 'Without a stop loss, a small loss can become a catastrophe. If you buy at $100 and it drops to $50, you\'ve lost 50%. With a stop at $95, you only lose 5%.',
              image: '⚠️',
            },
            {
              title: 'Where to Place It',
              content: 'For a long position (you bought the stock), place your stop loss below the current price. Usually just below a support level (a price where the stock tends to bounce).',
              image: '📍',
            },
            {
              title: 'Trailing Stop',
              content: 'A trailing stop moves up as the stock goes up. If you buy at $100 with a $5 trailing stop, and the stock goes to $110, your stop moves to $105. You lock in profit while still protecting against drops.',
              image: '🎢',
            },
            {
              title: 'The Golden Rule',
              content: 'NEVER enter a trade without a stop loss. The only exception is long-term investing where you\'ve done deep research and plan to hold for years.',
              image: '📜',
            },
            {
              title: 'Key Takeaway',
              content: 'Stop losses protect you from catastrophic losses. Always use them. They\'re your most important risk management tool.',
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
              content: 'Risk-reward compares how much you might lose to how much you might gain. It answers: "Is this trade worth taking?"',
              image: '⚖️',
            },
            {
              title: 'The Ratio',
              content: 'A 1:2 ratio means you risk $1 to make $2. A 1:3 ratio means you risk $1 to make $3. Higher is better because you can lose more trades and still come out ahead.',
              image: '📊',
            },
            {
              title: 'Why It Matters',
              content: 'If you have a 1:3 ratio, you can lose 2 out of 3 trades and still make money. Your one win ($3) covers your two losses ($1 each) plus profit.',
              image: '💰',
            },
            {
              title: 'Minimum Standard',
              content: 'Never take a trade with worse than 1:2 risk-reward. If you might lose more than you might gain, the math is against you.',
              image: '📉',
            },
            {
              title: 'Example',
              content: 'You buy at $100, target $110 (make $10), stop at $97 (lose $3). That\'s a 1:3.3 ratio - excellent! If target was $101 (make $1), that\'s 1:0.3 - terrible.',
              image: '🧮',
            },
            {
              title: 'Key Takeaway',
              content: 'Always check risk-reward before trading. Aim for at least 1:2. Good ratios let you be wrong often and still profitable.',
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
              content: 'Fear makes you sell when you should hold. You see the stock drop a little and panic, selling at the bottom before it bounces back up. This locks in your losses.',
              image: '😰',
            },
            {
              title: 'Greed in Trading',
              content: 'Greed makes you hold when you should sell. The stock goes up and you think "it\'ll go higher forever!" Then it crashes and you lose all your gains.',
              image: '😈',
            },
            {
              title: 'The Cycle',
              content: 'Losing traders: Fear makes them sell at bottoms. Winning traders: Greed makes them miss taking profits. Both emotions lose you money.',
              image: '🔄',
            },
            {
              title: 'Common Triggers',
              content: 'Big news excites you (greed). A losing streak scares you (fear). Seeing others make money (FOMO). All lead to bad decisions.',
              image: '⚡',
            },
            {
              title: 'The Solution',
              content: 'Have a written plan. "I will sell at X price, no matter what." Follow your plan, not your feelings. The market doesn\'t care about your emotions.',
              image: '📋',
            },
            {
              title: 'Key Takeaway',
              content: 'Fear and greed will ruin you. Follow a written trading plan to make decisions instead of emotions.',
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
              content: 'FOMO stands for "Fear Of Missing Out." You see a stock rocketing up and think "I need to buy NOW or I\'ll miss the gains!" So you buy at the top.',
              image: '😱',
            },
            {
              title: 'Why It\'s Dangerous',
              content: 'By the time you hear about a hot stock, the smart money (professional traders) has often already bought and is taking profits. You buy right before it drops.',
              image: '📉',
            },
            {
              title: 'The Cycle',
              content: 'Stock jumps on news → Everyone talks about it → You buy at the top → Early buyers sell → Stock drops → You lose money.',
              image: '🔄',
            },
            {
              title: 'Real Example',
              content: 'A stock is $50. Good news comes out, it jumps to $60. You buy at $60. Next day it drops to $55 as early buyers take profits. You\'re now down $5 per share.',
              image: '💸',
            },
            {
              title: 'The Solution',
              content: 'Accept you\'ll miss some moves. There will ALWAYS be another opportunity. Wait for proper setups instead of chasing price.',
              image: '🧘',
            },
            {
              title: 'Key Takeaway',
              content: 'Don\'t chase price. Missing a move is better than losing money chasing it. Patience pays off in trading.',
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
              title: 'What is a Trading Plan?',
              content: 'A trading plan is like a business plan for your trading. It\'s a written document that tells you exactly when to buy, when to sell, and how much to risk.',
              image: '📋',
            },
            {
              title: 'What Goes In It',
              content: 'Your plan should include: What signals you look for before buying, where you\'ll set your stop loss, where you\'ll take profits, and how much you\'ll risk per trade.',
              image: '✍️',
            },
            {
              title: 'Why You Need It',
              content: 'Without a plan, you\'re gambling. With a plan, you\'re running a business. A plan keeps you from making emotional decisions in the heat of the moment.',
              image: '🎯',
            },
            {
              title: 'Following Your Plan',
              content: 'The hardest part is actually following it. When a trade is losing, you\'ll want to break your rules. Don\'t. The plan is designed to protect you from yourself.',
              image: '🛡️',
            },
            {
              title: 'Adjusting Your Plan',
              content: 'Review your plan weekly. What is working? What is not? Adjust based on data, not emotions. But do not abandon it after a few losses.',
              image: '📊',
            },
            {
              title: 'Key Takeaway',
              content: 'Write down your trading rules and follow them. A good plan followed consistently beats a perfect plan abandoned when things get tough.',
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
              title: 'What is a Good Entry?',
              content: 'A good entry is buying at the right time - not too early (before the move starts) and not too late (after the move is over). You want to catch the move in the middle.',
              image: '🎯',
            },
            {
              title: 'What is Confluence?',
              content: 'Confluence means multiple things line up at the same time. Like: price is at support AND the trend is up AND there\'s a buy signal. More things lining up = higher chance of success.',
              image: '✨',
            },
            {
              title: 'Example of Good Entry',
              content: 'A stock is at $100 (support level you\'ve watched). The overall trend is up. A bullish candle pattern appears. Volume is high. All these together = good entry.',
              image: '📍',
            },
            {
              title: 'What is a Good Exit?',
              content: 'A good exit is selling at the right time - either taking your profit or cutting your loss before it gets worse. You should know your exit BEFORE you enter.',
              image: '🚪',
            },
            {
              title: 'Exits Protect You',
              content: 'Take profit exits lock in your gains so you don\'t give them back. Stop loss exits protect you from bigger losses. Both are essential.',
              image: '🛡️',
            },
            {
              title: 'Key Takeaway',
              content: 'Enter when multiple signals align (confluence). Exit according to your plan (profit target or stop loss). Never enter without knowing your exit.',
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
