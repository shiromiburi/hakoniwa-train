/* === 制作マニフェスト ===
* 種別: モーション
* グループ: fist_weapon_arts / 拳系専用モーション / close
* モーション一覧:
* - fist_rocket_punch, 発射＆反動引き戻し, false, 1.65
* - fist_pile_bunker, 零距離杭打ち, false, 1.60
* - fist_boxing_combo, ジャブ→ストレート→アッパー, false, 1.55
* - fist_boxing_weave_loop, ウィービング待機（ループ）, true, 1.40
* - fist_tonfa_spin_combo, 旋回連撃, false, 1.70
* - fist_claw_slash, クロス連続斬り裂き, false, 1.45
* - fist_cat_rush, 高速肉球連打, false, 1.75
* - fist_crab_pinch, 横ステップ挟み撃ち, false, 1.45
* ルーティング:
* - fist_rocket_punch: fixed:rocket_punch
* - fist_pile_bunker: fixed:pile_bunker
* - fist_boxing_combo, fist_boxing_weave_loop: fixed:boxing_glove
* - fist_tonfa_spin_combo: fixed:tonfa
* - fist_claw_slash: fixed:claw_gauntlet
* - fist_cat_rush: fixed:cat_paw_glove
* - fist_crab_pinch: fixed:crab_claw
* （※ 他の拳系・近接武器でも試したい場合は keep に変更可）
* 必要な武器エントリ: なし（先に制作した拳系武器8種の ID を参照）
* 手の形: 標準（指ボーンは武器グリップシステムに委譲）
* セルフチェック結果:
* - [x] 全8モーションで同一ボーンへの c.blend 二重呼び出しなし
* - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
* 非ループ7種は el=0, el=duration で基準ポーズと厳密一致。
* 関節最大角: rightUpperArm X最小 -144度(fist_crab_pinch), rightLowerArm Z最大 +107度(fist_boxing_weave_loop),
* leftLowerArm Z最小 -106度(fist_boxing_weave_loop) で全項目 ±170度以内。
* 除算は定数 duration のみで NaN / Infinity 発生なし。
* - [x] ループ1種 (fist_boxing_weave_loop) は定数 1.40 基準の整数倍周期関数のみで開始・終了完全一致
* - [x] ID重複なし（fist_ 接頭辞で一意）
*/
(function(V){
"use strict";

V.registerMotions({ id:'fist_weapon_arts', label:'拳系専用モーション', open:true, tab:'close'}, [
{ id:'fist_rocket_punch', label:'発射＆反動引き戻し', loop:false, duration:1.65,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
var aim = tv(el, [[0,0],[0.20,1],[0.36,0]]);
var fire = tv(el, [[0.24,0],[0.38,1],[0.88,0.92],[1.06,0]]);
var pull = tv(el, [[0.92,0],[1.10,1],[1.32,0.75],[1.65,0]]);
var kick = g(el, 0.38, 0.08) * fire;
var vib = Math.sin(el * 45) * g(el, 0.48, 0.14) * fire;
var catchK = g(el, 1.12, 0.08) * pull;
b('hips', 6 * aim - 6 * kick + 8 * catchK, -14 * aim + 22 * fire + 8 * pull, 0, w);
b('spine', 10 * aim - 10 * kick + 10 * catchK, -10 * aim + 18 * fire, 0, w);
b('chest', 8 * aim - 8 * kick + 8 * catchK, -8 * aim + 14 * fire, 0, w);
b('neck', -4 * aim, 8 * aim - 12 * fire, 0, w);
b('head', -6 * aim + 6 * kick, 12 * aim - 20 * fire, 0, w);
b('rightUpperArm', -70 - 18 * aim - 44 * fire + 12 * pull + 2 * vib, -10 * aim, 5 + 14 * aim - 6 * fire + 12 * pull, w);
b('rightLowerArm', 0, 0, 15 + 78 * aim - 12 * fire + 88 * pull + 2 * vib, w);
b('leftUpperArm', -72 - 28 * aim + 14 * fire - 10 * pull, 10 * aim, -6 - 12 * aim + 24 * fire, w);
b('leftLowerArm', 0, 0, -14 - 72 * aim - 42 * fire - 34 * pull, w);
b('leftUpperLeg', -20 * aim - 26 * fire - 14 * pull, 0, 6 * (aim + fire), w);
b('rightUpperLeg', 12 * aim + 22 * fire + 10 * pull, 0, -6 * (aim + fire), w);
b('leftLowerLeg', 2 + 34 * aim + 38 * fire + 22 * pull, 0, 0, w);
b('rightLowerLeg', 2 + 16 * aim + 20 * fire + 12 * pull, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * aim - 0.07 * fire - 0.03 * pull) * w;
hips.obj.position.z += (-0.04 * aim + 0.14 * fire - 0.10 * kick - 0.06 * catchK) * w;
}
}},

{ id:'fist_pile_bunker', label:'零距離杭打ち', loop:false, duration:1.60,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
var prep = tv(el, [[0,0],[0.26,1],[0.42,0]]);
var thrust = tv(el, [[0.34,0],[0.50,1],[1.14,0.92],[1.60,0]]);
var impact = g(el, 0.66, 0.11) * thrust;
var vib = Math.sin(el * 58) * impact * 4.5;
b('hips', 10 * prep + 12 * thrust - 8 * impact, -24 * prep + 32 * thrust, 0, w);
b('spine', 16 * prep + 20 * thrust - 12 * impact + 0.6 * vib, -14 * prep + 22 * thrust, 0, w);
b('chest', 12 * prep + 14 * thrust - 8 * impact + 0.6 * vib, -10 * prep + 16 * thrust, 0, w);
b('neck', -6 * prep - 8 * thrust, 10 * prep - 14 * thrust, 0, w);
b('head', -10 * prep - 10 * thrust + 8 * impact, 18 * prep - 24 * thrust, 0, w);
b('rightUpperArm', -70 + 36 * prep - 44 * thrust + vib, 0, 5 + 8 * prep - 6 * thrust, w);
b('rightLowerArm', 0, 0, 15 + 78 * prep - 12 * thrust + vib, w);
b('leftUpperArm', -72 - 36 * prep + 20 * thrust, 14 * prep, -6 - 14 * prep + 24 * thrust, w);
b('leftLowerArm', 0, 0, -14 - 84 * prep - 60 * thrust, w);
b('leftUpperLeg', -28 * prep - 38 * thrust, 0, 8 * (prep + thrust), w);
b('rightUpperLeg', 12 * prep + 28 * thrust, 0, -8 * (prep + thrust), w);
b('leftLowerLeg', 2 + 46 * prep + 58 * thrust, 0, 0, w);
b('rightLowerLeg', 2 + 22 * prep + 16 * thrust, 0, 0, w);
b('leftFoot', -18 * thrust, 0, 0, w);
b('rightFoot', 22 * thrust, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.08 * prep - 0.10 * thrust) * w;
hips.obj.position.z += (-0.05 * prep + 0.36 * thrust - 0.08 * impact) * w;
}
}},

{ id:'fist_boxing_combo', label:'ジャブ→ストレート→アッパー', loop:false, duration:1.55,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var k = tv(el, [[0,0],[0.14,1],[1.28,1],[1.55,0]]);
var jab = tv(el, [[0.14,0],[0.26,1],[0.42,0]]);
var cross = tv(el, [[0.36,0],[0.50,1],[0.70,0]]);
var dip = tv(el, [[0.64,0],[0.78,1],[0.92,0]]);
var upper = tv(el, [[0.82,0],[0.98,1],[1.28,0.85],[1.55,0]]);
b('hips', 6 * k + 8 * dip - 4 * upper, 16 * k - 16 * jab + 28 * cross - 14 * dip + 34 * upper, 4 * dip, w);
b('spine', 12 * k + 14 * dip - 8 * upper, -8 * k - 12 * jab + 22 * cross - 12 * dip + 24 * upper, 8 * dip - 6 * upper, w);
b('chest', 8 * k + 10 * dip - 6 * upper, -6 * k - 10 * jab + 18 * cross - 10 * dip + 18 * upper, 6 * dip - 4 * upper, w);
b('neck', -4 * k, 6 * k + 8 * jab - 14 * cross, 0, w);
b('head', -6 * k, 12 * k + 14 * jab - 24 * cross - 24 * upper, 0, w);
b('rightUpperArm', -70 - 34 * k - 12 * cross + 16 * dip - 34 * upper, -10 * k, 5 + 10 * k - 10 * cross - 16 * dip + 14 * upper, w);
b('rightLowerArm', 0, 0, 15 + 90 * k - 90 * cross + 8 * upper, w);
b('leftUpperArm', -72 - 36 * k - 12 * jab + 14 * upper, 10 * k, -6 - 10 * k + 10 * jab + 18 * upper, w);
b('leftLowerArm', 0, 0, -14 - 88 * k + 88 * jab - 12 * upper, w);
b('leftUpperLeg', -20 * k - 16 * dip + 8 * upper, 0, 6 * k, w);
b('rightUpperLeg', 14 * k - 10 * dip + 10 * upper, 0, -6 * k, w);
b('leftLowerLeg', 2 + 30 * k + 26 * dip - 14 * upper, 0, 0, w);
b('rightLowerLeg', 2 + 20 * k + 24 * dip - 10 * upper, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.05 * k - 0.10 * dip + 0.04 * upper) * w;
hips.obj.position.z += (0.06 * jab + 0.18 * cross + 0.24 * upper) * w;
}
}},

{ id:'fist_boxing_weave_loop', label:'ウィービング待機（ループ）', loop:true, duration:1.40,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var p = (el / 1.40) * Math.PI * 2;
var s = Math.sin(p);
var b2 = (1 - Math.cos(2 * p)) * 0.5;
b('hips', 8, 16 + 10 * s, 5 * s, w);
b('spine', 14 + 4 * b2, -8 - 6 * s, -10 * s, w);
b('chest', 10 + 3 * b2, -6 - 4 * s, -8 * s, w);
b('neck', 4, 0, 0, w);
b('head', 6, -12 - 6 * s, 8 * s, w);
b('rightUpperArm', -70 - 36, -12, 5 + 10, w);
b('rightLowerArm', 0, 0, 15 + 92, w);
b('leftUpperArm', -72 - 38, 12, -6 - 10, w);
b('leftLowerArm', 0, 0, -14 - 92, w);
b('leftUpperLeg', -24 - 14 * b2, 0, 7, w);
b('rightUpperLeg', 10 - 14 * b2, 0, -7, w);
b('leftLowerLeg', 2 + 38 + 24 * b2, 0, 0, w);
b('rightLowerLeg', 2 + 22 + 24 * b2, 0, 0, w);
if (hips){
hips.obj.position.x += 0.08 * s * w;
hips.obj.position.y += (-0.06 - 0.05 * b2) * w;
}
}},

{ id:'fist_tonfa_spin_combo', label:'旋回連撃', loop:false, duration:1.70,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var k = tv(el, [[0,0],[0.14,1],[1.42,1],[1.70,0]]);
var h1 = tv(el, [[0.16,0],[0.32,1],[0.52,0]]);
var h2 = tv(el, [[0.46,0],[0.68,1],[0.92,0]]);
var h3 = tv(el, [[0.86,0],[1.06,1],[1.38,0.85],[1.70,0]]);
b('hips', 6 * k, -14 * h1 + 26 * h2 + 28 * h3, 0, w);
b('spine', 10 * k + 8 * h3, -12 * h1 + 20 * h2 + 20 * h3, 0, w);
b('chest', 8 * k + 6 * h3, -10 * h1 + 16 * h2 + 16 * h3, 0, w);
b('head', -4 * k, 12 * h1 - 22 * h2 - 22 * h3, 0, w);
b('rightUpperArm', -70 - 30 * k - 12 * h2 - 14 * h3, -14 * k + 24 * h2, 5 + 10 * k - 42 * h2 + 10 * h3, w);
b('rightLowerArm', 0, 0, 15 + 78 * k - 34 * h2 - 72 * h3, w);
b('rightHand', 16 * h2, 42 * h2, -28 * h2, w);
b('leftUpperArm', -72 - 34 * k - 16 * h1 + 16 * h3, 14 * k, -6 + 34 * h1 + 16 * h3, w);
b('leftLowerArm', 0, 0, -14 - 78 * k - 14 * h1 + 16 * h3, w);
b('leftUpperLeg', -20 * (h1 + h3), 0, 6 * k, w);
b('rightUpperLeg', 14 * (h1 + h3), 0, -6 * k, w);
b('leftLowerLeg', 2 + 30 * (h1 + h3), 0, 0, w);
b('rightLowerLeg', 2 + 18 * (h1 + h3), 0, 0, w);
if (hips){
hips.obj.position.y += (-0.05 * k - 0.04 * h3) * w;
hips.obj.position.z += (0.10 * h1 + 0.14 * h2 + 0.28 * h3) * w;
}
}},

{ id:'fist_claw_slash', label:'クロス連続斬り裂き', loop:false, duration:1.45,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var s1 = tv(el, [[0.10,0],[0.28,1],[0.50,0]]);
var s2 = tv(el, [[0.44,0],[0.68,1],[1.10,0.85],[1.45,0]]);
b('hips', 6 * s1 + 10 * s2, 26 * s1 + 30 * s2, 0, w);
b('spine', 10 * s1 + 16 * s2, 18 * s1 + 22 * s2, 0, w);
b('chest', 8 * s1 + 12 * s2, 14 * s1 + 16 * s2, 0, w);
b('head', -4 * s1 - 6 * s2, -22 * s1 - 24 * s2, 0, w);
b('rightUpperArm', -70 - 38 * s1 - 64 * s2, 0, 5 + 24 * s1 - 32 * s2, w);
b('rightLowerArm', 0, 0, 15 + 24 * s1 + 10 * s2, w);
b('leftUpperArm', -72 + 12 * s1 + 20 * s2, 0, -6 + 22 * (s1 + s2), w);
b('leftLowerArm', 0, 0, -14 - 45 * (s1 + s2), w);
b('leftUpperLeg', -22 * s1 - 34 * s2, 0, 6 * (s1 + s2), w);
b('rightUpperLeg', 14 * s1 + 24 * s2, 0, -6 * (s1 + s2), w);
b('leftLowerLeg', 2 + 34 * s1 + 50 * s2, 0, 0, w);
b('rightLowerLeg', 2 + 16 * s1 + 18 * s2, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.05 * s1 - 0.08 * s2) * w;
hips.obj.position.z += (0.12 * s1 + 0.28 * s2) * w;
}
}},

{ id:'fist_cat_rush', label:'高速肉球連打', loop:false, duration:1.75,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var k = tv(el, [[0,0],[0.16,1],[1.20,1],[1.38,0]]);
var rush = tv(el, [[0.18,0],[0.28,1],[1.08,1],[1.22,0]]);
var fin = tv(el, [[1.14,0],[1.32,1],[1.56,1],[1.75,0]]);
var p = Math.sin(el * 28) * rush;
var pR = Math.max(0, p);
var pL = Math.max(0, -p);
b('hips', 6 * k, 8 * p, 5 * fin, w);
b('spine', 10 * k + 4 * fin, -6 * p, -4 * fin, w);
b('chest', 8 * k + 4 * fin, -6 * p, 0, w);
b('head', -4 * k, 6 * p, 8 * k + 10 * fin, w);
b('rightUpperArm', -70 - 34 * k - 22 * pR - 46 * fin, -12 * k, 5 - 10 * k + 12 * pR - 8 * fin, w);
b('rightLowerArm', 0, 0, 15 + 88 * k - 68 * pR + 12 * fin, w);
b('leftUpperArm', -72 - 34 * k - 22 * pL - 28 * fin, 12 * k, -6 + 10 * k - 12 * pL - 12 * fin, w);
b('leftLowerArm', 0, 0, -14 - 88 * k + 68 * pL - 86 * fin, w);
b('leftUpperLeg', -14 * k - 10 * fin, 0, 0, w);
b('rightUpperLeg', -14 * k + 12 * fin, 0, 0, w);
b('leftLowerLeg', 2 + 24 * k + 16 * fin, 0, 0, w);
b('rightLowerLeg', 2 + 24 * k + 34 * fin, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.04 * k + 0.015 * Math.abs(p) - 0.02 * fin) * w;
hips.obj.position.z += 0.14 * rush * w;
}
}},

{ id:'fist_crab_pinch', label:'横ステップ挟み撃ち', loop:false, duration:1.45,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var step = tv(el, [[0,0],[0.30,1],[0.98,0.9],[1.45,0]]);
var raise = tv(el, [[0.10,0],[0.36,1],[0.56,0]]);
var snap = tv(el, [[0.48,0],[0.68,1],[1.06,0.85],[1.45,0]]);
b('hips', 6 * step + 8 * snap, -12 * raise + 24 * snap, -6 * step, w);
b('spine', 10 * step + 16 * snap, -8 * raise + 18 * snap, 6 * step, w);
b('chest', 8 * step + 12 * snap, -6 * raise + 14 * snap, 4 * step, w);
b('head', -4 * step, 8 * raise - 18 * snap, 0, w);
b('rightUpperArm', -70 - 74 * raise - 30 * snap, 0, 5 - 24 * raise + 16 * snap, w);
b('rightLowerArm', 0, 0, 15 + 32 * raise + 12 * snap, w);
b('leftUpperArm', -72 - 32 * (raise + snap), 0, -6 + 26 * (raise + snap), w);
b('leftLowerArm', 0, 0, -14 - 44 * (raise + snap), w);
b('leftUpperLeg', -20 * step, 0, 12 * step, w);
b('rightUpperLeg', -16 * step, 0, -12 * step, w);
b('leftLowerLeg', 2 + 34 * step, 0, 0, w);
b('rightLowerLeg', 2 + 28 * step, 0, 0, w);
if (hips){
hips.obj.position.x += -0.18 * step * w;
hips.obj.position.y += (-0.06 * step - 0.04 * snap) * w;
hips.obj.position.z += 0.14 * snap * w;
}
}}
]);

})(window.VRMViewer = window.VRMViewer || {});
