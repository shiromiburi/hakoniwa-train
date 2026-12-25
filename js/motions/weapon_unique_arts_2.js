/* === 制作マニフェスト ===
* 種別: モーション
* グループ: weapon_unique_arts_2 / 固有武器モーション2（4種） / close
* モーション一覧:
* - halb_sweep_thrust, 大薙ぎ払い→石突突き, false, 1.75
* - halb_stance_loop, 長柄構え（ループ）, true, 2.20
* - bs_activate_combo, 起動→回転二連斬り, false, 1.65
* - bs_twin_stance_loop, 斜め八双構え（ループ）, true, 2.00
* - crow_pry_smash, こじ開け引っ掛け→叩きつけ, false, 1.55
* - crow_shoulder_loop, 肩乗せ待機（ループ）, true, 2.20
* - baton_suppress, 受け払い→制圧連撃, false, 1.50
* - baton_ready_loop, 警備警戒構え（ループ）, true, 2.00
* ルーティング:
* - halb_sweep_thrust, halb_stance_loop: fixed:halberd
* - bs_activate_combo, bs_twin_stance_loop: fixed:beam_saber
* - crow_pry_smash, crow_shoulder_loop: fixed:crowbar
* - baton_suppress, baton_ready_loop: fixed:baton
* （※ 選択武器のまま再生したい場合は keep に変更可）
* 必要な武器エントリ: なし（既存近接武器 ID を使用）
* 手の形: 標準（指ボーンは武器グリップシステムが自動制御）
* セルフチェック結果:
* - [x] 全8モーションで同一ボーンへの c.blend 二重呼び出しなし
* - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
* 非ループ4種は el=0, el=duration で基準ポーズと厳密一致。
* 関節最大角: rightUpperArm X最小 -142度(bs_activate_combo), hips Y最小 -110度(bs_activate_combo),
* rightLowerArm Z最大 +111度(crow_shoulder_loop) で全項目 ±170度以内。
* 定数 duration のみの除算で NaN / Infinity 発生なし。
* - [x] ループ4種 (halb_stance_loop, bs_twin_stance_loop, crow_shoulder_loop, baton_ready_loop) は
* 定数 duration 基準の整数倍周期関数のみで開始・終了完全一致
* - [x] ID重複なし（halb_ / bs_ / crow_ / baton_ 接頭辞で一意）
*/
(function(V){
"use strict";

V.registerMotions({ id:'weapon_unique_arts_2', label:'固有武器モーション2（4種）', open:true, tab:'close'}, [
// === ハルバード ===
{ id:'halb_sweep_thrust', label:'大薙ぎ払い→石突突き', loop:false, duration:1.75,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var prep = tv(el, [[0,0],[0.24,1],[0.42,0]]);
var sweep = tv(el, [[0.32,0],[0.56,1],[0.86,0]]);
var thrust = tv(el, [[0.80,0],[1.06,1],[1.42,0.88],[1.75,0]]);
b('hips', 6 * prep + 8 * sweep + 10 * thrust, -28 * prep + 34 * sweep + 26 * thrust, 0, w);
b('spine', 10 * prep + 12 * sweep + 18 * thrust, -16 * prep + 24 * sweep + 18 * thrust, 0, w);
b('chest', 8 * prep + 8 * sweep + 14 * thrust, -14 * prep + 18 * sweep + 14 * thrust, 0, w);
b('neck', -4 * (prep + thrust), 14 * prep - 18 * sweep - 14 * thrust, 0, w);
b('head', -6 * (prep + thrust), 24 * prep - 28 * sweep - 22 * thrust, 0, w);
b('rightUpperArm', -70 + 18 * prep - 38 * sweep - 34 * thrust, -14 * sweep, 5 - 32 * prep + 24 * sweep - 8 * thrust, w);
b('rightLowerArm', 0, 0, 15 + 64 * prep + 18 * sweep - 8 * thrust, w);
b('leftUpperArm', -72 - 36 * prep - 34 * sweep - 36 * thrust, 14 * sweep, -6 - 14 * prep + 30 * sweep - 12 * thrust, w);
b('leftLowerArm', 0, 0, -14 - 44 * prep - 20 * sweep - 36 * thrust, w);
b('leftUpperLeg', -20 * prep - 24 * sweep - 38 * thrust, 0, 8 * (prep + sweep + thrust), w);
b('rightUpperLeg', 10 * prep + 14 * sweep + 26 * thrust, 0, -8 * (prep + sweep + thrust), w);
b('leftLowerLeg', 2 + 34 * prep + 40 * sweep + 56 * thrust, 0, 0, w);
b('rightLowerLeg', 2 + 18 * prep + 22 * sweep + 16 * thrust, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * prep - 0.07 * sweep - 0.09 * thrust) * w;
hips.obj.position.z += (0.10 * sweep + 0.34 * thrust) * w;
}
}},

{ id:'halb_stance_loop', label:'長柄構え（ループ）', loop:true, duration:2.20,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var br = Math.sin((el / 2.20) * Math.PI * 2);
b('hips', 6, 18, 0, w);
b('spine', 10 + 1.5 * br, -10, 0, w);
b('chest', 8 + 1.5 * br, -8, 0, w);
b('neck', -4, -4, 0, w);
b('head', -6 - 1.5 * br, -6, 0, w);
b('rightUpperArm', -70 + 12 + 1.5 * br, -10, 5 - 14, w);
b('rightLowerArm', 0, 0, 15 + 72, w);
b('leftUpperArm', -72 - 36 + 1.5 * br, 12, -6 - 10, w);
b('leftLowerArm', 0, 0, -14 - 44, w);
b('leftUpperLeg', -24, 0, 8, w);
b('rightUpperLeg', 18, 0, -8, w);
b('leftLowerLeg', 2 + 38, 0, 0, w);
b('rightLowerLeg', 2 + 20, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.07 + 0.006 * br) * w;
}
}},

// === ビームセーバー ===
{ id:'bs_activate_combo', label:'起動→回転二連斬り', loop:false, duration:1.65,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var act = tv(el, [[0,0],[0.20,1],[0.38,0]]);
var cut1 = tv(el, [[0.30,0],[0.48,1],[0.72,0]]);
var turn = tv(el, [[0.48,0],[0.80,-110],[1.14,40],[1.42,28],[1.65,0]]);
var cut2 = tv(el, [[0.78,0],[1.04,1],[1.36,0.85],[1.65,0]]);
b('hips', 6 * act + 8 * cut1 + 10 * cut2, turn, 0, w);
b('spine', 8 * act + 12 * cut1 + 16 * cut2, -12 * act + 18 * cut1 + 20 * cut2, 0, w);
b('chest', 6 * act + 10 * cut1 + 12 * cut2, -10 * act + 14 * cut1 + 16 * cut2, 0, w);
b('neck', 0, 10 * act - 12 * cut1 - 14 * cut2, 0, w);
b('head', -4 * act, 18 * act - 20 * cut1 - 22 * cut2, 0, w);
b('rightUpperArm', -70 - 16 * act - 64 * cut1 - 72 * cut2, 0, 5 - 16 * act - 28 * cut1 + 24 * cut2, w);
b('rightLowerArm', 0, 0, 15 + 64 * act + 12 * cut1 + 8 * cut2, w);
b('leftUpperArm', -72 + 12 * act + 20 * (cut1 + cut2), 0, -6 + 22 * (act + cut1 + cut2), w);
b('leftLowerArm', 0, 0, -14 - 42 * (act + cut1 + cut2), w);
b('leftUpperLeg', -16 * act - 24 * cut1 - 32 * cut2, 0, 6 * (cut1 + cut2), w);
b('rightUpperLeg', 10 * act + 18 * cut1 + 24 * cut2, 0, -6 * (cut1 + cut2), w);
b('leftLowerLeg', 2 + 26 * act + 38 * cut1 + 48 * cut2, 0, 0, w);
b('rightLowerLeg', 2 + 16 * act + 18 * cut1 + 16 * cut2, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.04 * act - 0.06 * cut1 - 0.08 * cut2) * w;
hips.obj.position.z += (0.12 * cut1 + 0.32 * cut2) * w;
}
}},

{ id:'bs_twin_stance_loop', label:'斜め八双構え（ループ）', loop:true, duration:2.00,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var br = Math.sin((el / 2.00) * Math.PI * 2);
b('hips', 6, 14, 0, w);
b('spine', 8 + 1.5 * br, -8, 0, w);
b('chest', 6 + 1.5 * br, -6, 0, w);
b('neck', -4, -4, 0, w);
b('head', -6 - 1.5 * br, -6, 0, w);
b('rightUpperArm', -70 - 52 + 2 * br, -16, 5 - 26, w);
b('rightLowerArm', 0, 0, 15 + 78, w);
b('leftUpperArm', -72 - 36 + 1.5 * br, 10, -6 - 10, w);
b('leftLowerArm', 0, 0, -14 - 24, w);
b('leftUpperLeg', -20, 0, 6, w);
b('rightUpperLeg', 16, 0, -6, w);
b('leftLowerLeg', 2 + 32, 0, 0, w);
b('rightLowerLeg', 2 + 18, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 + 0.006 * br) * w;
}
}},

// === バール ===
{ id:'crow_pry_smash', label:'こじ開け引っ掛け→叩きつけ', loop:false, duration:1.55,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var reach = tv(el, [[0,0],[0.22,1],[0.42,0]]);
var pull = tv(el, [[0.34,0],[0.54,1],[0.76,0]]);
var smash = tv(el, [[0.72,0],[0.96,1],[1.28,0.86],[1.55,0]]);
b('hips', 10 * reach - 8 * pull + 14 * smash, 14 * reach - 20 * pull + 24 * smash, 0, w);
b('spine', 16 * reach - 14 * pull + 24 * smash, 10 * reach - 14 * pull + 16 * smash, 0, w);
b('chest', 12 * reach - 10 * pull + 18 * smash, 8 * reach - 12 * pull + 12 * smash, 0, w);
b('head', -8 * reach + 6 * pull - 10 * smash, -14 * reach + 16 * pull - 18 * smash, 0, w);
b('rightUpperArm', -70 - 44 * reach - 24 * pull + 12 * smash, 0, 5 - 12 * (reach + pull) + 14 * smash, w);
b('rightLowerArm', 0, 0, 15 + 16 * reach + 82 * pull + 8 * smash, w);
b('leftUpperArm', -72 + 12 * (reach + pull) + 16 * smash, 0, -6 + 24 * (reach + pull + smash), w);
b('leftLowerArm', 0, 0, -14 - 46 * (reach + pull + smash), w);
b('leftUpperLeg', -24 * reach - 12 * pull - 30 * smash, 0, 6 * smash, w);
b('rightUpperLeg', 14 * reach - 10 * pull + 22 * smash, 0, -6 * smash, w);
b('leftLowerLeg', 2 + 38 * reach + 20 * pull + 46 * smash, 0, 0, w);
b('rightLowerLeg', 2 + 18 * reach + 22 * pull + 16 * smash, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * reach - 0.04 * pull - 0.08 * smash) * w;
hips.obj.position.z += (0.14 * reach - 0.10 * pull + 0.24 * smash) * w;
}
}},

{ id:'crow_shoulder_loop', label:'肩乗せ待機（ループ）', loop:true, duration:2.20,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var p = (el / 2.20) * Math.PI * 2;
var sw = Math.sin(p), br = Math.cos(p);
b('hips', 0, -14 + 4 * sw, -5, w);
b('spine', 4 + 1.5 * br, 8 - 3 * sw, 5, w);
b('chest', 2 + 1.5 * br, 6 - 3 * sw, 4, w);
b('head', -2, 8, -8, w);
b('rightUpperArm', -70 - 42 + 2 * br, -14, 5 - 18, w);
b('rightLowerArm', 0, 0, 15 + 96, w);
b('leftUpperArm', -72 + 10, 0, -6 + 22, w);
b('leftLowerArm', 0, 0, -14 - 66, w);
b('leftUpperLeg', -8, 0, 6, w);
b('rightUpperLeg', -4, 0, -6, w);
b('leftLowerLeg', 2 + 14, 0, 0, w);
b('rightLowerLeg', 2 + 10, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.02 + 0.005 * br) * w;
}
}},

// === 警棒 ===
{ id:'baton_suppress', label:'受け払い→制圧連撃', loop:false, duration:1.50,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var parry = tv(el, [[0,0],[0.16,1],[0.42,0]]);
var hit1 = tv(el, [[0.38,0],[0.56,1],[0.78,0]]);
var hit2 = tv(el, [[0.72,0],[0.94,1],[1.24,0.85],[1.50,0]]);
b('hips', 6 * (parry + hit1 + hit2), -14 * parry + 26 * hit1 - 18 * hit2, 0, w);
b('spine', 10 * (parry + hit1 + hit2), -10 * parry + 20 * hit1 - 14 * hit2, 0, w);
b('chest', 8 * (parry + hit1 + hit2), -8 * parry + 16 * hit1 - 10 * hit2, 0, w);
b('head', -4 * (parry + hit1 + hit2), 10 * parry - 16 * hit1 + 12 * hit2, 0, w);
b('rightUpperArm', -70 - 36 * parry - 38 * hit1 - 44 * hit2, -10 * parry, 5 - 24 * parry + 22 * hit1 - 28 * hit2, w);
b('rightLowerArm', 0, 0, 15 + 68 * parry + 20 * hit1 + 16 * hit2, w);
b('leftUpperArm', -72 - 38 * parry + 14 * (hit1 + hit2), 10 * parry, -6 - 10 * parry + 22 * (hit1 + hit2), w);
b('leftLowerArm', 0, 0, -14 - 36 * parry - 54 * (hit1 + hit2), w);
b('leftUpperLeg', -16 * parry - 22 * hit1 - 30 * hit2, 0, 5 * (hit1 + hit2), w);
b('rightUpperLeg', 10 * parry + 16 * hit1 + 22 * hit2, 0, -5 * (hit1 + hit2), w);
b('leftLowerLeg', 2 + 26 * parry + 34 * hit1 + 46 * hit2, 0, 0, w);
b('rightLowerLeg', 2 + 16 * parry + 16 * hit1 + 16 * hit2, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.04 * parry - 0.05 * hit1 - 0.07 * hit2) * w;
hips.obj.position.z += (0.10 * hit1 + 0.24 * hit2) * w;
}
}},

{ id:'baton_ready_loop', label:'警備警戒構え（ループ）', loop:true, duration:2.00,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var br = Math.sin((el / 2.00) * Math.PI * 2);
b('hips', 4, 16, 0, w);
b('spine', 8 + 1.5 * br, -10, 0, w);
b('chest', 6 + 1.5 * br, -8, 0, w);
b('neck', -4, -2, 0, w);
b('head', -6 - 1.5 * br, -4, 0, w);
b('rightUpperArm', -70 - 30 + 1.5 * br, -12, 5 + 8, w);
b('rightLowerArm', 0, 0, 15 + 74, w);
b('leftUpperArm', -72 - 34 + 1.5 * br, 10, -6 - 8, w);
b('leftLowerArm', 0, 0, -14 - 28, w);
b('leftUpperLeg', -18, 0, 5, w);
b('rightUpperLeg', 14, 0, -5, w);
b('leftLowerLeg', 2 + 28, 0, 0, w);
b('rightLowerLeg', 2 + 16, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.04 + 0.005 * br) * w;
}
}}
]);

})(window.VRMViewer = window.VRMViewer || {});
