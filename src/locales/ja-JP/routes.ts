export default {
  'routes.title': 'ルート',
  'routes.button.add': 'ルートを追加',
  'routes.table.routeTargets': 'ルーティング先',
  'routes.table.traffic': 'トラフィックの割合',
  'routes.table.setAsFallback': 'フォールバックに設定',
  'routes.form.target.title': 'ルーティング先',
  'routes.form.target.add': 'ルーティング先を追加',
  'routes.form.target.advanced': '詳細',
  'routes.form.target.fallback': 'フォールバック先',
  'routes.form.target.weight': '重み',
  'routes.form.target.remove': '削除',
  'routes.form.target.model': 'モデル',
  'routes.form.metadata.title': 'メタデータ',
  'routes.form.metadata.add': 'メタデータを追加',
  'routes.table.label.fallback': 'フォールバック',
  'routes.form.metadata.size': 'サイズ',
  'routes.form.metadata.activeSize': 'アクティブサイズ',
  'routes.form.metadata.tags': 'タグ',
  'routes.form.metadata.maxTokens': '最大 Token 数',
  'routes.form.metadata.dimension': '次元数',
  'routes.form.metadata.license': 'ライセンス',
  'routes.form.metadata.releaseDate': 'リリース日',
  'routes.form.metadata.languages': '言語',
  'routes.form.metadata.icons': 'アイコン',
  'routes.form.metadata.uploadIcon': 'アイコンをアップロード',
  'routes.form.fallback.warning':
    'フォールバック先の変更は 1 分後に反映されます。',
  'routes.form.weight.tips': 'ルーティング先へのトラフィックの重み。',
  'routes.lb.routeBy': 'ルーティング方式',
  'routes.table.lbMode': 'ルーティング方式',
  'routes.lb.mode.weighted': 'ターゲット重み',
  'routes.lb.mode.policy': 'ポリシー',
  'routes.lb.form.mode.weighted': 'ターゲット重み',
  'routes.lb.form.mode.policy': 'ポリシー',
  'routes.lb.form.mode.weighted.tips':
    '重みに応じてターゲット間でトラフィックを分割します。すべてのターゲットの重みは 0 超である必要があります。',
  'routes.lb.form.mode.policy.tips':
    '有効なポリシープラグインがターゲットを選択します(ポリシー)。有効なプラグインがない場合はラウンドロビンになります。',
  'routes.lb.mode.invalid': '無効',
  'routes.lb.mode.invalid.tooltip':
    '重みが混在しています。このルートは利用できません — ゲートウェイはこのルートを提供しません。すべてのターゲットの重みを 0 超にするか、すべて 0 にしてください。',
  'routes.lb.sessionAffinity': 'セッションアフィニティ',
  'routes.lb.sessionAffinity.tips':
    '同じセッションのリクエストを同じルーティング先に送ります。セッションは順序付きキーチェーン（ヘッダーまたは本文のキー）で識別されます。',
  'routes.lb.sessionKeys': 'セッションキー(順序あり、先頭一致)',
  'routes.lb.sessionKeys.source.header': 'ヘッダー',
  'routes.lb.sessionKeys.source.bodyKey': '本文のキー',
  'routes.lb.sessionKeys.keyPlaceholder': 'キー名(例: session-id)',
  'routes.lb.sessionKeys.add': 'セッションキーを追加',
  'routes.lb.sessionKeys.required':
    'セッションアフィニティを有効にする場合は少なくとも 1 つのセッションキーが必要です',
  'routes.lb.sessionKeys.keyRequired': 'キー名を入力してください',
  'routes.lb.leastLoad': '最小インフライトリクエスト',
  'routes.lb.leastLoad.tips':
    '各ターゲットのインフライトリクエスト数に基づいてスコアリングし、最も少ないターゲットを優先します。',
  'routes.lb.influence': '重み',
  'routes.lb.weight.mixed':
    '重み付きモードではすべてのターゲットに 0 超の重みが必要です。ポリシールーティングを使用する場合は LB モードを切り替えてください。',
  'routes.form.target.maxRunningRequests':
    'インスタンスあたりの最大インフライトリクエスト数',
  'routes.lb.systemone': '意思決定サービスルーティング',
  'routes.lb.systemone.tips':
    'タスクの難易度でターゲットをスコアリングします。各リクエスト(切り詰め後)はモデル選択の質問とともに Jev 互換意思決定サービスへ送られ、その回答が加重投票になります。意思決定の失敗、タイムアウト、または非 2xx 応答時は他のプラグインへサイレントにフォールバックします。',
  'routes.lb.systemone.provider': '意思決定サービス',
  'routes.lb.systemone.provider.tips':
    '意思決定サービスを選択:外部の TypeSafe プロバイダー、またはローカルにデプロイされた decision モデル(decision カテゴリの実行中のデプロイ)。',
  'routes.lb.systemone.provider.group.local': 'ローカルデプロイ',
  'routes.lb.systemone.provider.required': '意思決定サービスを選択してください',
  'routes.lb.systemone.instructions': '指示',
  'routes.lb.systemone.instructions.tips':
    '意思決定サービスに送るモデル選択の質問への追加ガイダンスです。',
  'routes.lb.systemone.instructions.required': '指示を入力してください',
  'routes.lb.systemone.criteria': 'モデル評価基準',
  'routes.lb.systemone.criteria.add': '評価基準を追加',
  'routes.lb.systemone.criteria.tips':
    'モデル名 → 能力の説明:意思決定サービスが各リクエストに適したモデルを選ぶための根拠です。',
  'routes.lb.systemone.criteria.generate': 'ターゲットから生成',
  'routes.lb.systemone.criteria.modelPlaceholder': 'モデル名',
  'routes.lb.systemone.criteria.descPlaceholder':
    '能力の説明(例: 最強の推論 / 安くて高速)',
  'routes.lb.systemone.criteria.required':
    'スマートルーティングを有効にする場合は評価基準を少なくとも 1 つ設定してください',
  'routes.lb.systemone.criteria.nameRequired':
    'すべての評価基準にモデル名を入力してください',
  'routes.lb.systemone.criteria.valueRequired':
    'すべての評価基準に説明を入力してください',
  'routes.lb.systemone.criteria.duplicate':
    '評価基準のモデル名は重複できません',
  'routes.lb.groups.title': 'ターゲットグループ',
  'routes.lb.groups.tips':
    'ポリシープラグインが適用される前に、リクエストごとに候補ターゲットを絞り込みます。条件をすべて満たす最初のグループが採用され、その名前を挙げたターゲットだけが残ります。有効にすると `default` グループが作成され、どのグループにも一致しなかったリクエストを受ける最後のグループとして固定されます。',
  'routes.lb.groups.add': 'グループを追加',
  'routes.lb.groups.edit': '名前を変更',
  'routes.lb.groups.remove': 'グループを削除',
  'routes.lb.groups.unnamed': '（無名）',
  'routes.lb.groups.default.tips':
    'default グループには条件がありません。他のどのグループにも一致しなかったリクエストを受け持ちます。編集はできず、削除のみ可能です。所属させるターゲットは、各ターゲットの「ターゲットグループ」で選択してください。',
  'routes.lb.groups.byModel': 'モデル名でグループ化',
  'routes.lb.groups.context': 'コンテキスト長',
  'routes.lb.groups.context.tips':
    'リクエストのサイズがこの範囲内であることが条件です。リクエスト本文のバイト数、または推定プロンプトトークン数（バイト数からの換算ではなく、ゲートウェイがトークナイザーで計測した値）で測れます。ゲートウェイが計測しなかったリクエストは一致しません。空の側は判定されません。',
  'routes.lb.groups.context.add': 'コンテキスト条件を追加',
  'routes.lb.groups.context.remove': 'コンテキスト条件を削除',
  'routes.lb.groups.context.required':
    'コンテキスト条件の最小値または最大値の少なくとも一方を入力するか、条件を削除してください',
  'routes.lb.groups.context.type.bytes': 'バイト',
  'routes.lb.groups.context.type.tokens': 'トークン（推定）',
  'routes.lb.groups.model.tips':
    'モデル名が {model} のリクエストを受け持ちます。「モデル名で」によって、このモデルを提供するターゲットから自動作成され、それらのターゲットが追加されています。編集はできず、削除のみ可能です。',
  'routes.lb.groups.nameRequired': '各グループの名前を入力してください',
  'routes.lb.groups.nameInvalid':
    'グループ名は英字で始まり、小文字・数字・ハイフンのみ使用できます（最大 63 文字）',
  'routes.lb.groups.duplicate': 'グループ名は重複できません',
  'routes.lb.groups.header': 'ヘッダー条件',
  'routes.lb.groups.header.tips':
    'リクエストヘッダーの条件です。すべて満たす必要があります。条件のないグループはすべてのリクエストに一致します。',
  'routes.lb.groups.header.add': 'ヘッダー条件を追加',
  'routes.lb.groups.header.remove': 'ヘッダー条件を削除',
  'routes.lb.groups.header.namePlaceholder': 'ヘッダー名、例: x-tenant',
  'routes.lb.groups.header.valuePlaceholder': '値',
  'routes.lb.groups.header.nameRequired':
    '各条件のヘッダー名を入力してください',
  'routes.lb.groups.header.valueRequired':
    '各ヘッダー条件の値を入力してください',
  'routes.lb.groups.match.exact': '完全一致',
  'routes.lb.groups.match.prefix': '前方一致',
  'routes.lb.groups.contextMin': '最小',
  'routes.lb.groups.contextMax': '最大',
  'routes.lb.groups.context.range':
    '最小コンテキスト長は最大コンテキスト長以下にしてください',
  'routes.lb.groups.tokens.range':
    '最小トークン数は最大トークン数以下にしてください',
  'routes.lb.groups.image': '画像コンテンツ',
  'routes.lb.groups.image.tips':
    'リクエストが画像部分を含むかどうか。「画像なし」も条件になります（テキスト専用プール）。チェックしない場合は条件を削除します。',
  'routes.lb.groups.image.add': '画像条件を追加',
  'routes.lb.groups.image.remove': '画像条件を削除',
  'routes.lb.groups.image.yes': '画像を含む',
  'routes.lb.groups.image.no': '画像なし',
  'routes.lb.failoverRetries': 'ターゲットフェイルオーバーの再試行回数',
  'routes.lb.failoverRetries.tips':
    'あるターゲットで失敗したリクエストが、ルート内の別のターゲットへ移される回数です。0（既定）は最初の試行で終了し、フォールバック先へ進みます。同じターゲットが再試行されることはないため、実際の回数はターゲット数にも制限されます。',
  'routes.lb.fallbackFailoverRetries':
    'フォールバック先のフェイルオーバー再試行回数',
  'routes.lb.fallbackFailoverRetries.tips':
    'フォールバック先に対する同じ回数で、フォールバック先に到達してから独立に数えます。0（既定）はフォールバック先を 1 回だけ試します。',
  'routes.form.target.inGroups': '所属',
  'routes.form.target.inGroups.tips':
    'クリックしてこのターゲットが属するグループを選択'
};
