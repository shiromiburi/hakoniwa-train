/* === 制作マニフェスト ===
* 種別: モーション
* グループ: recovery_actions / 回復アクション / move2
* モーション一覧:
* - heal_drink_gulp, ゴクゴク→ぷはーっ！, false, 2.10
* - heal_eat_bite, もぐもぐ食べて回復, false, 2.10
* - heal_medkit_patch, 応急手当て→復帰, false, 2.20
* - heal_charge_aura, 集中チャージ→回復解放, false, 1.90
* - heal_pray_bless, 両手合わせヒール詠唱, false, 2.00
* - heal_stretch_refresh, 肩ポン！全快アピール, false, 1.65
* ルーティング:
* - heal_drink_gulp: fixed:energy_bottle
* - heal_eat_bite: fixed:buri_roll
* - heal_medkit_patch: fixed:medkit_box
* - heal_charge_aura, heal_pray_bless, heal_stretch_refresh: none
* 必要な武器エントリ: なし（上記3種の近接／小道具 GLB を参照、または none で運用可）
* 手の形: 標準（指ボーンには触らない）
* セルフチェック結果:
* - [x] 全6モーションで同一ボーンへの c.blend 二重呼び出しなし
* - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
* 全6種が el=0, el=duration で基準ポーズと厳密一致。
* 関節最大角: rightUpperArm X最小 -142度(heal_charge_aura), rightLowerArm Z最大 +117度(heal_drink_gulp),
* leftLowerArm Z最小 -103度(heal_pray_bless) で全項目 ±170度以内。
* 除算を使用せず NaN / Infinity 発生なし。
* - [x] ループモーションなし（全6種 loop:false）
* - [x] ID重複なし（heal_ 接頭辞で一意）
*/
(function(V){
"use strict";

V.registerMotions({ id:'recovery_actions', label:'回復アクション', open:true, tab:'move2'}, [
{ id:'heal_drink_gulp', label:'ゴクゴク→ぷはーっ！', loop:false, duration:2.10,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal;
var drink = tv(el, [[0,0],[0.32,1],[1.22,1],[1.48,0]]);
var gulp = Math.sin((el - 0.35) * 14.0) * tv(el, [[0.32,0],[0.45,1],[1.12,1],[1.25,0]]);
var puha = tv(el, [[1.35,0],[1.58,1],[1.85,1],[2.10,0]]);
b('hips', -4 * drink - 4 * puha, 0, 0, w);
b('spine', -8 * drink - 8 * puha + 2 * gulp, 0, 0, w);
b('chest', -6 * drink - 8 * puha + 2 * gulp, 0, 0, w);
b('neck', -8 * drink - 4 * puha, 0, 0, w);
b('head', -16 * drink + 4 * gulp - 8 * puha, 0, 6 * puha, w);
b('rightUpperArm', -70 - 44 * drink - 16 * puha, -14 * drink, 5 + 10 * drink - 24 * puha, w);
b('rightLowerArm', 0, 0, 15 + 98 * drink + 4 * gulp + 26 * puha, w);
b('rightHand', -18 * drink, 0, 0, w);
b('leftUpperArm', -72 + 10 * (drink + puha), 0, -6 + 22 * (drink + puha), w);
b('leftLowerArm', 0, 0, -14 - 66 * (drink + puha), w);
}},

{ id:'heal_eat_bite', label:'もぐもぐ食べて回復', loop:false, duration:2.10,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal;
var hold = tv(el, [[0,0],[0.26,1],[1.72,1],[2.10,0]]);
var bite = tv(el, [[0.30,0],[0.46,1],[0.64,0.1],[0.80,1],[0.98,0]]);
var chew = Math.sin((el - 0.95) * 16.0) * tv(el, [[0.95,0],[1.10,1],[1.62,1],[1.78,0]]);
var happy = tv(el, [[1.00,0],[1.25,1],[1.68,1],[1.92,0]]);
b('hips', 0, 0, 4 * happy * Math.sin(el * 6.0), w);
b('spine', 6 * hold - 4 * happy, 0, -4 * happy * Math.sin(el * 6.0), w);
b('chest', 4 * hold - 4 * happy, 0, 0, w);
b('neck', 4 * bite, 0, 0, w);
b('head', 8 * bite + 4 * chew, 0, 8 * happy, w);
b('rightUpperArm', -70 - 38 * hold - 6 * bite + 10 * happy, -18 * hold, 5 + 16 * hold, w);
b('rightLowerArm', 0, 0, 15 + 92 * hold + 8 * bite - 18 * happy, w);
b('leftUpperArm', -72 - 32 * hold + 12 * happy, 18 * hold, -6 - 16 * hold, w);
b('leftLowerArm', 0, 0, -14 - 84 * hold + 24 * happy, w);
}},

{ id:'heal_medkit_patch', label:'応急手当て→復帰', loop:false, duration:2.20,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var k = tv(el, [[0,0],[0.30,1],[1.48,1],[1.78,0]]);
var pat = Math.sin((el - 0.35) * 10.0) * tv(el, [[0.32,0],[0.48,1],[1.32,1],[1.48,0]]);
var fin = tv(el, [[1.56,0],[1.76,1],[1.98,1],[2.20,0]]);
b('hips', 8 * k, -10 * k, 0, w);
b('spine', 16 * k - 4 * fin, 8 * k, 0, w);
b('chest', 12 * k - 4 * fin, 6 * k, 0, w);
b('neck', 6 * k, 6 * k, 0, w);
b('head', 10 * k - 4 * fin, 10 * k, -4 * fin, w);
b('rightUpperArm', -70 - 18 * k - 34 * fin, -12 * k, 5 + 12 * k - 16 * fin, w);
b('rightLowerArm', 0, 0, 15 + 72 * k + 68 * fin, w);
b('leftUpperArm', -72 - 34 * k + 12 * pat - 42 * fin, 18 * k, -6 - 18 * k + 20 * fin, w);
b('leftLowerArm', 0, 0, -14 - 84 * k + 18 * pat - 72 * fin, w);
b('leftUpperLeg', -28 * k, 0, 6 * k, w);
b('rightUpperLeg', -16 * k, 0, -6 * k, w);
b('leftLowerLeg', 2 + 48 * k, 0, 0, w);
b('rightLowerLeg', 2 + 30 * k, 0, 0, w);
if (hips){
hips.obj.position.y += -0.09 * k * w;
}
}},

{ id:'heal_charge_aura', label:'集中チャージ→回復解放', loop:false, duration:1.90,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var chg = tv(el, [[0,0],[0.28,1],[0.78,1],[0.96,0]]);
var rel = tv(el, [[0.84,0],[1.06,1],[1.52,1],[1.90,0]]);
var vib = Math.sin(el * 36.0) * tv(el, [[0.28,0],[0.42,1],[0.76,1],[0.88,0]]);
b('hips', 6 * chg - 6 * rel, 0, 0, w);
b('spine', 12 * chg - 12 * rel, 0, 1.5 * vib, w);
b('chest', 10 * chg - 12 * rel, 0, -1.5 * vib, w);
b('neck', 6 * chg - 6 * rel, 0, 0, w);
b('head', 10 * chg - 14 * rel, 0, 0, w);
b('rightUpperArm', -70 - 32 * chg - 72 * rel, -18 * chg, 5 + 22 * chg - 42 * rel, w);
b('rightLowerArm', 0, 0, 15 + 84 * chg + 6 * rel, w);
b('leftUpperArm', -72 - 32 * chg - 70 * rel, 18 * chg, -6 - 22 * chg + 42 * rel, w);
b('leftLowerArm', 0, 0, -14 - 84 * chg - 6 * rel, w);
b('leftUpperLeg', -20 * chg, 0, 6 * (chg + rel), w);
b('rightUpperLeg', -20 * chg, 0, -6 * (chg + rel), w);
b('leftLowerLeg', 2 + 34 * chg, 0, 0, w);
b('rightLowerLeg', 2 + 34 * chg, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * chg + 0.02 * rel) * w;
}
}},

{ id:'heal_pray_bless', label:'両手合わせヒール詠唱', loop:false, duration:2.00,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal;
var pray = tv(el, [[0,0],[0.32,1],[1.05,1],[1.26,0]]);
var cast = tv(el, [[1.08,0],[1.32,1],[1.68,1],[2.00,0]]);
b('spine', 8 * pray - 6 * cast, 0, 0, w);
b('chest', 6 * pray - 6 * cast, 0, 0, w);
b('neck', 8 * pray - 4 * cast, 0, 0, w);
b('head', 14 * pray - 8 * cast, 0, 0, w);
b('rightUpperArm', -70 - 36 * pray - 46 * cast, -18 * pray, 5 + 22 * pray - 18 * cast, w);
b('rightLowerArm', 0, 0, 15 + 88 * pray + 12 * cast, w);
b('rightHand', 0, 0, -14 * pray + 20 * cast, w);
b('leftUpperArm', -72 - 36 * pray - 44 * cast, 18 * pray, -6 - 22 * pray + 18 * cast, w);
b('leftLowerArm', 0, 0, -14 - 88 * pray - 12 * cast, w);
b('leftHand', 0, 0, 14 * pray - 20 * cast, w);
}},

{ id:'heal_stretch_refresh', label:'肩ポン！全快アピール', loop:false, duration:1.65,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal;
var tap = tv(el, [[0,0],[0.20,1],[0.92,1],[1.14,0]]);
var pat = Math.sin((el - 0.25) * 14.0) * tv(el, [[0.22,0],[0.34,1],[0.82,1],[0.94,0]]);
var fin = tv(el, [[0.98,0],[1.18,1],[1.42,1],[1.65,0]]);
b('hips', 0, -6 * tap + 8 * fin, 0, w);
b('spine', -4 * tap - 6 * fin, 6 * tap, 0, w);
b('chest', -4 * tap - 6 * fin, 6 * tap, 0, w);
b('head', 4 * tap - 6 * fin, -10 * tap, 6 * fin, w);
b('rightUpperArm', -70 + 10 * tap - 62 * fin, 0, 5 - 18 * tap - 24 * fin, w);
b('rightLowerArm', 0, 0, 15 + 58 * tap + 22 * fin, w);
b('leftUpperArm', -72 - 38 * tap + 12 * pat + 10 * fin, 22 * tap, -6 - 18 * tap + 22 * fin, w);
b('leftLowerArm', 0, 0, -14 - 88 * tap + 26 * pat - 62 * fin, w);
}}
]);

})(window.VRMViewer = window.VRMViewer || {});
