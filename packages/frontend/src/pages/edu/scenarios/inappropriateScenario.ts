// 不適切投稿編：スライド33-36
export const inappropriateScenario = {
    id: 'flaming',
    title: 'SNSへの不適切投稿',
    description: '「鍵垢（非公開）だから大丈夫」という油断が人生を変える？',
    messages: [
      { sender: 'self', avatar: '私', text: 'バイト暇すぎて死ぬｗｗ', time: '20:00' },
      { sender: 'self', avatar: '私', text: '【画像：厨房の冷蔵庫に入ってみた写真】', time: '20:01' },
      { sender: 'other', avatar: 'D', text: 'やば！それ絶対炎上するやつじゃんｗｗ', time: '20:05' },
      { sender: 'self', avatar: '私', text: '大丈夫、親しい友達しか見てないしｗ', time: '20:06' },
      { type: 'system', text: 'ーー 数時間後 ーー' },
      { sender: 'other', avatar: 'D', text: 'おい！お前の写真、誰かがスクショして拡散されてるぞ！', time: '23:30' },
      { sender: 'other', avatar: 'D', text: 'まとめサイトにも載ってるし、学校名まで特定されてる…', time: '23:32' },
    ],
    choices: [
      { 
        text: 'すぐに投稿を削除して謝罪する', 
        risk: '高', 
        comment: '一度拡散されたものは「デジタルタトゥー」として一生ネットに残ります。消しても手遅れなことが多いです。', 
        bestAction: '「公開ボタンを押す前に、玄関に貼れる内容か？」を考えるべきでした。すぐに親や学校に正直に話し、対応を仰ぎましょう。' 
      },
      { 
        text: '「誰が流したの？」と犯人探しをする', 
        risk: '高', 
        comment: '原因を作ったのは自分です。他人のせいにしても事態は解決しません。', 
        bestAction: 'SNSは「誰がどこで繋がっているかわからない」場所です。非公開設定を過信せず、一生残って困るものは絶対に投稿しないようにしましょう。' 
      }
    ]
  };