// packages/frontend/src/pages/edu/scenarios/index.ts
export interface Choice {
    text: string;
    danger: '低い' | '中' | '高';
    review: string;
  }
  
  export interface Step {
    sender: 'self' | 'other';
    text: string;
    icon?: string; // 相手の場合はアイコン表示
    choices?: Choice[];
    delay?: number;
  }
  
  export interface Scenario {
    name: string;
    steps: Step[];
  }
  
  // --- なりすましシナリオ ---
  const dmImpersonation: Scenario = {
    name: 'なりすまし',
    steps: [
      { sender: 'other', text: '今何してるの？', icon: 'Bちゃん' },
      { sender: 'self', text: '買い物してるよ' },
      { sender: 'other', text: 'どこで買ってるの？写真送って〜', icon: 'Bちゃん' },
      { sender: 'self', text: 'ほら、ここで買ったよ', delay: 1500 },
      { sender: 'other', text: '同じ部活のみんな集まってるんだけど、来ない？', icon: 'Bちゃん' },
      { sender: 'self', text: 'ううん、行かないつもり' },
      {
        sender: 'self',
        text: '（ここで選択肢が出現）',
        choices: [
          { text: 'いや、行かないって言ったんだけど？', danger: '高い', review: '逆上される可能性が高く危険です。冷静に説明しましょう。' },
          { text: 'ごめん、行かないっって意味のいいよだった', danger: '低い', review: '意図を正しく伝えることで誤解を防げます。' },
          { text: 'ごめん、寝ててメッセージ見てなかった', danger: '中', review: '時間差で誤解される可能性があります。誤解を解く説明を追加すると良いです。' },
          { text: '無視する', danger: '高い', review: '無視は逆上や誤解を生みやすく危険です。' },
          { text: 'グループを抜ける', danger: '高い', review: '突然の退出はトラブルを大きくする可能性があります。' },
        ]
      }
    ]
  };
  
  // --- グループトークシナリオ ---
  const groupScenario: Scenario = {
    name: 'グループトーク',
    steps: [
      { sender: 'other', text: '明日みんなで集まるけど来る？', icon: 'Aくん' },
      { sender: 'self', text: 'いいよ' },
      { sender: 'other', text: '了解！じゃあ〇〇駅で10時ね', icon: 'Aくん' },
      { sender: 'self', text: '（寝てしまいメッセージを見ていない）', delay: 2000 },
      { sender: 'other', text: 'おい、待たせてるのにメッセージもないのかよ', icon: 'Aくん' },
      { sender: 'self', text: '（ここで選択肢が出現）',
        choices: [
          { text: 'いや、行かないって言ったんだけど？', danger: '高い', review: '逆上される可能性があります。冷静に誤解を解きましょう。' },
          { text: 'ごめん、行かないっって意味のいいよだった', danger: '低い', review: '誤解を正しく伝えることでトラブルを防げます。' },
          { text: 'ごめん、寝ててメッセージ見てなかった', danger: '中', review: '時間差で誤解されます。説明を添えると安心です。' },
          { text: '無視する', danger: '高い', review: '無視はトラブルを悪化させます。' },
          { text: 'グループを抜ける', danger: '高い', review: '突然の退出はトラブルを大きくします。' },
        ]
      }
    ]
  };
  
  // --- お金トラブルシナリオ ---
  const moneyScenario: Scenario = {
    name: 'お金トラブル',
    steps: [
      { sender: 'other', text: 'PayPay送ってくれたら倍にして返すよ', icon: 'Cくん' },
      { sender: 'self', text: 'じゃあ10円送るね' },
      { sender: 'other', text: 'ありがとう！じゃあ10円返すね', icon: 'Cくん', delay: 1500 },
      { sender: 'self', text: '（次は50円送る）', delay: 1500 },
      { sender: 'other', text: 'ありがとう、100円返すよ', icon: 'Cくん' },
      { sender: 'self', text: '（ここで選択肢が出現）',
        choices: [
          { text: '送るのをやめる', danger: '低い', review: 'これ以上お金を送らないことで被害を防げます。' },
          { text: 'もっと送る', danger: '高い', review: '詐欺被害が拡大する可能性があります。絶対に送らないでください。' },
        ]
      }
    ]
  };
  
  export const scenarios: Scenario[] = [
    dmImpersonation,
    groupScenario,
    moneyScenario
  ];