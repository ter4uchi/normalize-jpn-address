/**
 * Apps Script に無いホスト API の代わり。esbuild の inject でバンドル内の参照をここの実装に
 * 置き換える（グローバルには何も足さない）。
 *
 * ライブラリ 3.2.0 から、Range で取った本文のバイト長を TextEncoder で確かめるようになった。
 * 再試行の待ち（setTimeout）はここでは置き換えない。inject はバンドル全体の setTimeout を
 * 置き換えてしまい、依存パッケージのタイマー（lru-cache の TTL など）まで同期で走らせるため。
 * 待ちは scripts/build.mjs の gasSleepPlugin がライブラリの sleep だけを Utilities.sleep に差し替える。
 */
class GasTextEncoder {
  readonly encoding = 'utf-8'

  encode(input = ''): Uint8Array {
    // getBytes() は符号付き（-128〜127）で返るので 0〜255 に直す
    const bytes = Utilities.newBlob(input).getBytes()
    return Uint8Array.from(bytes, (b) => b & 0xff)
  }
}

export { GasTextEncoder as TextEncoder }
