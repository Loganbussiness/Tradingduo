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

  // Create lessons with expanded content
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
              content: 'A stock represents a share in the ownership of a company. When you buy a stock, you become a partial owner of that company. Companies issue stocks to raise money for growth and operations.',
            },
            {
              type: 'text',
              title: 'Why Do Companies Issue Stocks?',
              content: 'Companies issue stocks to raise capital without taking on debt. This money can be used for expansion, research, hiring, or other business needs. In return, investors get ownership stakes and potential profits.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'If you buy 1 share of Apple stock, you own a tiny fraction of Apple Inc. If Apple makes money and grows, your share value increases. You may also receive dividends (profit sharing).',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Stocks can increase or decrease in value based on company performance, market conditions, and investor sentiment. Past performance doesn\'t guarantee future results.',
            },
            {
              type: 'text',
              title: 'Types of Stocks',
              content: 'Common stocks give voting rights and potential dividends. Preferred stocks have priority for dividends but usually no voting rights. Growth stocks reinvest profits for expansion, while dividend stocks pay out profits to shareholders.',
            },
            {
              type: 'key-point',
              title: 'Risk vs Reward',
              content: 'Stocks offer higher potential returns than savings accounts or bonds, but also come with higher risk. You can lose money if the stock price drops or the company fails.',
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
              title: 'Regular Trading Hours',
              content: 'The US stock market (NYSE and NASDAQ) is open Monday through Friday, 9:30 AM to 4:00 PM Eastern Time. This is when most trading volume occurs and prices are most liquid.',
            },
            {
              type: 'text',
              title: 'Pre-Market Trading',
              content: 'Pre-market trading occurs before regular hours, typically from 4:00 AM to 9:30 AM ET. Volume is lower, spreads are wider, and prices can be more volatile. Not all brokers support pre-market trading.',
            },
            {
              type: 'text',
              title: 'After-Hours Trading',
              content: 'After-hours trading runs from 4:00 PM to 8:00 PM ET. Like pre-market, it has lower volume and higher volatility. Important news often breaks during this time, causing significant price moves.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Pre-market and after-hours trading exist but have lower volume and higher volatility. Beginner traders should stick to regular hours initially.',
            },
            {
              type: 'text',
              title: 'Market Holidays',
              content: 'The stock market is closed on major holidays like New Year\'s Day, Independence Day, Thanksgiving, and Christmas. Always check the calendar before planning trades.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'If a company announces earnings after the close at 4:30 PM, the stock may move dramatically in after-hours trading. This gap may or may not hold when regular trading opens the next day.',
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
              content: 'A market order executes immediately at the current market price. It guarantees execution but not price. Use when speed is more important than getting a specific price.',
            },
            {
              type: 'text',
              title: 'Limit Orders',
              content: 'A limit order only executes at a specific price or better. It guarantees price but not execution. Use when you want to control the price you pay or receive.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'If you set a limit buy order at $50, it will only execute if the price drops to $50 or below. If the stock never reaches $50, your order won\'t fill.',
            },
            {
              type: 'text',
              title: 'Stop Orders',
              content: 'A stop order becomes a market order when a specified price is reached. Stop-loss orders protect against losses, while stop-limit orders combine stop and limit features.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Market orders can have slippage (you might get a worse price than expected). Limit orders avoid slippage but may not fill if the price never reaches your target.',
            },
            {
              type: 'text',
              title: 'Order Duration',
              content: 'Day orders expire at the end of the trading day. Good-til-canceled (GTC) orders remain active until filled or cancelled. Fill-or-kill (FOK) orders must execute immediately and completely or be cancelled.',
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
              content: 'Each candlestick shows the open, high, low, and close price for a time period. The body shows the range between open and close, while wicks show the high and low.',
            },
            {
              type: 'key-point',
              title: 'Green Candle',
              content: 'Price closed higher than it opened (bullish). The bottom of the body is the open, top is the close.',
            },
            {
              type: 'key-point',
              title: 'Red Candle',
              content: 'Price closed lower than it opened (bearish). The top of the body is the open, bottom is the close.',
            },
            {
              type: 'text',
              title: 'Reading Price Action',
              content: 'Long candles indicate strong momentum. Short candles indicate consolidation or indecision. Long wicks show rejection of prices at those levels.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'A candle with a small body and long lower wick suggests buyers stepped in at lower prices and pushed the price back up - this is called a bullish rejection candle.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Chart patterns like dojis, hammers, and engulfing candles can signal potential reversals. Always combine with other indicators for confirmation.',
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
              content: 'Moving averages smooth out price data to identify trends. They calculate the average price over a specified period, updating as new data comes in.',
            },
            {
              type: 'text',
              title: 'Simple Moving Average (SMA)',
              content: 'SMA gives equal weight to all periods in the calculation. A 50-day SMA averages the last 50 closing prices. It\'s reliable but slower to react to recent price changes.',
            },
            {
              type: 'text',
              title: 'Exponential Moving Average (EMA)',
              content: 'EMA gives more weight to recent prices, making it faster to react to price changes. It\'s preferred by short-term traders who want quicker signals.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'In an uptrend, the 50-day EMA will be above the 50-day SMA because recent higher prices pull the EMA up faster. When price crosses below the SMA, it may signal a trend change.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Common periods: 20-day for short-term, 50-day for medium-term, 200-day for long-term trends. Use multiple MAs together for confirmation.',
            },
            {
              type: 'text',
              title: 'Golden Cross and Death Cross',
              content: 'When a shorter MA crosses above a longer MA, it\'s called a golden cross (bullish). When it crosses below, it\'s a death cross (bearish). These are major trend signals.',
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
              title: 'What is Support?',
              content: 'Support is a price level where buying pressure is strong enough to prevent further decline. It\'s like a floor - price bounces off it multiple times as buyers step in.',
            },
            {
              type: 'text',
              title: 'What is Resistance?',
              content: 'Resistance is a price level where selling pressure is strong enough to prevent further advance. It\'s like a ceiling - price struggles to break through as sellers emerge.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'If a stock has bounced off $100 three times in the past month, $100 is a strong support level. Traders will look to buy near $100 with a stop loss just below it.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'The more times a level is tested, the stronger it becomes. But once a level breaks, it often reverses role - support becomes resistance and vice versa.',
            },
            {
              type: 'text',
              title: 'Trading Support and Resistance',
              content: 'Buy near support with stop loss below it. Sell near resistance with stop loss above it. Breakouts occur when price pushes through these levels with strong volume.',
            },
            {
              type: 'key-point',
              title: 'False Breakouts',
              content: 'Watch for false breakouts where price briefly breaks a level then reverses. This often traps traders on the wrong side. Wait for confirmation before entering breakout trades.',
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
              content: 'Never risk more than 1-2% of your account on a single trade. This ensures you can survive a string of losses without wiping out your account.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'With a $10,000 account, risking 1% means you can lose $100 on a trade. If your stop loss is $2 away from entry, you can buy 50 shares ($100 ÷ $2 = 50).',
            },
            {
              type: 'text',
              title: 'Calculating Position Size',
              content: 'Position size = (Account value × Risk percentage) ÷ (Entry price - Stop loss). This formula ensures you never risk more than your chosen percentage.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Proper position sizing is more important than your entry strategy. Even great entries can be devastating if you risk too much on them.',
            },
            {
              type: 'text',
              title: 'Adjusting for Volatility',
              content: 'More volatile stocks require smaller position sizes to maintain the same risk level. Wider stops mean fewer shares, tighter stops mean more shares.',
            },
            {
              type: 'key-point',
              title: 'Kelly Criterion',
              content: 'Advanced traders use the Kelly Criterion to optimize position size based on win rate and risk-reward ratio. However, even Kelly suggests sizing conservatively.',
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
              content: 'A stop loss automatically exits your trade if price moves against you by a specified amount. It\'s your insurance policy against catastrophic losses.',
            },
            {
              type: 'text',
              title: 'Types of Stop Losses',
              content: 'Fixed stop losses are set at a specific price. Trailing stops move with favorable price action to lock in profits. Percentage stops are based on the entry price.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'If you buy at $100 with a stop at $95, your maximum loss is $5 per share. If the stock rises to $110 with a trailing stop of 5%, the stop moves to $104.50, locking in $4.50 profit.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Stop losses are essential for risk management. Never trade without one. The only exception is for very long-term investors with strict diversification.',
            },
            {
              type: 'text',
              title: 'Where to Place Stop Losses',
              content: 'Place stops just below support for long positions, just above resistance for short positions. Avoid obvious levels where others might target stops.',
            },
            {
              type: 'key-point',
              title: 'Stop Hunting',
              content: 'Markets sometimes push through obvious stop levels to trigger them before reversing. Consider placing stops slightly outside obvious levels to avoid being stopped out.',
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
              content: 'The ratio between your potential loss and potential profit on a trade. It determines whether your winners can outweigh your losers over time.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'A 1:3 risk-reward means you risk $1 to make $3. If you win 40% of the time, you\'ll profit over time: (0.4 × $3) - (0.6 × $1) = $0.60 per trade.',
            },
            {
              type: 'text',
              title: 'Minimum Recommended Ratio',
              content: 'Aim for at least 1:2 risk-reward. This means your potential profit is at least twice your potential loss. More skilled traders aim for 1:3 or better.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Good risk-reward allows profitability even with a 40-50% win rate. Poor risk-reward requires an extremely high win rate to be profitable.',
            },
            {
              type: 'text',
              title: 'Calculating Risk-Reward',
              content: 'Risk = Entry - Stop loss. Reward = Target - Entry. Ratio = Reward ÷ Risk. Always calculate this before entering a trade.',
            },
            {
              type: 'key-point',
              title: 'When to Take Less',
              content: 'Sometimes it\'s worth taking a lower risk-reward if the setup has a very high probability of success. Quality of setup matters alongside the ratio.',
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
              title: 'Fear in Trading',
              content: 'Fear causes traders to sell at the bottom and miss opportunities. It also prevents taking valid signals due to worry about potential losses.',
            },
            {
              type: 'text',
              title: 'Greed in Trading',
              content: 'Greed causes traders to hold winners too long, take excessive risks, and overtrade. It often follows winning streaks when confidence becomes overconfidence.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'After a big win, a trader might double their position size, violating their risk management rules. This is greed in action and often leads to giving back gains.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Successful trading requires controlling emotions and following a plan. The market doesn\'t care about your feelings - stick to your system.',
            },
            {
              type: 'text',
              title: 'Emotional Triggers',
              content: 'Common triggers: losing streaks (fear), winning streaks (greed), missing a move (FOMO), market news (excitement). Recognize your triggers and have a plan for them.',
            },
            {
              type: 'key-point',
              title: 'Managing Emotions',
              content: 'Keep a trading journal to review emotional decisions. Take breaks after big wins or losses. Stick to your written trading plan regardless of how you feel.',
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
              content: 'The fear of missing out causes traders to chase prices after big moves. They buy at the top because they don\'t want to miss out on gains that have already happened.',
            },
            {
              type: 'text',
              title: 'Why FOMO is Dangerous',
              content: 'Chasing price often leads to buying at the top, just before a reversal. By the time you hear about a big move, the smart money has often already taken profits.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'A stock jumps 20% on good news. You buy at the high. The next day, it drops 10% as early buyers take profits. You\'re now down and stuck in a losing trade.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Chasing price often leads to buying at the top. Wait for proper setups and don\'t worry about missing moves - there will always be another opportunity.',
            },
            {
              type: 'text',
              title: 'Overcoming FOMO',
              content: 'Accept that you\'ll miss some moves. Focus on your own plan and edge. If you miss a move, it\'s better than losing money chasing it. There\'s always another trade.',
            },
            {
              type: 'key-point',
              title: 'FOMO and Social Media',
              content: 'Social media amplifies FOMO by constantly showing big winners. Remember that people rarely post their losers. Focus on your own performance, not others\' highlights.',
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
              content: 'Entry rules, exit rules, position sizing, risk management rules, timeframes to trade, markets to trade, and daily routines.',
            },
            {
              type: 'text',
              title: 'Entry Rules',
              content: 'Specific conditions that must be met before entering a trade: chart patterns, indicator signals, time of day, market conditions, confirmation requirements.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'Entry rule: "Only buy when price bounces off support with RSI below 30 and increasing volume. Enter on the candle that confirms the bounce."',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Write down your plan and follow it consistently. A plan you don\'t follow is useless. Trading without a plan is gambling.',
            },
            {
              type: 'text',
              title: 'Exit Rules',
              content: 'Take profit targets, stop loss placement, trailing stop rules, time-based exits, and conditions for early exit if the setup invalidates.',
            },
            {
              type: 'key-point',
              title: 'Review and Adjust',
              content: 'Review your plan weekly. What is working? What is not? Adjust based on data, not emotions. But do not abandon your plan after a few losses.',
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
              content: 'Look for confluence of factors: support/resistance, trend direction, indicator signals, volume confirmation, and market conditions.',
            },
            {
              type: 'text',
              title: 'Confluence',
              content: 'The more factors that align at your entry point, the higher the probability of success. One signal is okay, three or more aligned signals are much better.',
            },
            {
              type: 'example',
              title: 'Example',
              content: 'Good entry: Price at support (1), RSI oversold (2), bullish candle pattern (3), increasing volume (4). This confluence of 4 factors increases success probability.',
            },
            {
              type: 'key-point',
              title: 'Key Point',
              content: 'Have predefined exit points for both profits and losses. Never enter a trade without knowing where you\'ll exit, regardless of outcome.',
            },
            {
              type: 'text',
              title: 'Exit Strategies',
              content: 'Scale out of positions in parts rather than all at once. Move stops to breakeven once the trade is profitable. Let winners run but have a trailing stop.',
            },
            {
              type: 'key-point',
              title: 'When to Exit Early',
              content: 'Exit early if the setup invalidates: momentum fades, opposite signal appears, news changes the thesis, or market conditions become unfavorable.',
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
