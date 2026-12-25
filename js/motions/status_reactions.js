/* === 制作マニフェスト ===
* 種別: モーション
* グループ: status_reactions / 状態異常・やられ・受け身 / move2
* モーション一覧:
* - react_banana_slip, スッテンコロリン転倒, false, 1.75
* - react_burn_panic, 火だるまアチチパニック, false, 1.90
* - react_shock_electrocute, ビリビリ硬直→脱力, false, 1.85
* - react_freeze_shiver, カチンコチン氷結→解凍, false, 2.10
* - react_stun_dizzy_loop, ピヨりめまいフラフラ（ループ）, true, 2.00
* - react_hit_light, 軽ヒットのけぞり, false, 0.70
* - react_hit_heavy, 強吹っ飛び〜ダウン復帰, false, 1.75
* - react_ukemi_air, 空中吹っ飛び受け身, false, 1.25
* - react_knockdown_wakeup, ダウン→跳ね起き（キップアップ）, false, 1.55
* - react_poison_weak, ゼェハァ膝つき脱力, false, 2.10
* ルーティング: 上記10種すべて none
* 必要な武器エントリ: なし
* 手の形: 標準（指ボーンには触らない）
* セルフチェック結果:
* - [x] 全10モーションで同一ボーンへの c.blend 二重呼び出しなし
* - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
* 非ループ9種は el=0, el=duration で基準ポーズと厳密一致。
* 意図的1回転を行う react_ukemi_air (hips X=-360) は単軸回転（他2軸0固定、終了時0）。
* 他関節はすべて ±170度以内（最大: react_banana_slip rightUpperArm X=-144度, react_ukemi_air LowerLeg X=+104度）。
* 除算は定数 2.00 のみで NaN / Infinity 発生なし。
* - [x] ループ1種 (react_stun_dizzy_loop) は定数 2.00 基準の sin/cos 周期関数のみで開始・終了完全一致
* - [x] ID重複なし（react_ 接頭辞で一意）
*/
(function(V){
"use strict";

V.registerMotions({ id:'status_reactions', label:'状態異常・やられ・受け身', open:true, tab:'move2'}, [
{ id:'react_banana_slip', label:'スッテンコロリン転倒', loop:false, duration:1.75,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
var slip = tv(el, [[0,0],[0.18,1],[0.36,0]]);
var fall = tv(el, [[0.24,0],[0.48,1],[1.08,1],[1.42,0]]);
var bounce = g(el, 0.56, 0.08) * fall;
var getup = tv(el, [[1.05,0],[1.32,1],[1.75,0]]);
b('hips', 10 * slip - 78 * fall + 16 * getup, 0, 8 * slip, w);
b('spine', -16 * slip + 14 * fall + 22 * getup, 0, 0, w);
b('chest', -12 * slip + 12 * fall + 16 * getup, 0, 0, w);
b('neck', -6 * slip + 10 * fall, 0, 0, w);
b('head', -10 * slip + 18 * fall + 8 * getup, 0, 0, w);
b('rightUpperArm', -70 - 74 * slip - 14 * fall - 22 * getup, 0, 5 - 38 * slip - 32 * fall, w);
b('rightLowerArm', 0, 0, 15 + 16 * slip + 48 * fall + 44 * getup, w);
b('leftUpperArm', -72 - 74 * slip - 14 * fall - 22 * getup, 0, -6 + 38 * slip + 32 * fall, w);
b('leftLowerArm', 0, 0, -14 - 16 * slip - 48 * fall - 44 * getup, w);
b('rightUpperLeg', -68 * slip - 26 * fall - 24 * getup, 0, -8 * fall, w);
b('leftUpperLeg', 12 * slip - 34 * fall - 24 * getup, 0, 8 * fall, w);
b('leftLowerLeg', 2 + 24 * slip + 42 * fall + 44 * getup, 0, 0, w);
b('rightLowerLeg', 2 + 8 * slip + 54 * fall + 44 * getup, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * slip - 0.44 * fall + 0.05 * bounce - 0.10 * getup) * w;
hips.obj.position.z += (0.14 * slip - 0.16 * fall) * w;
}
}},

{ id:'react_burn_panic', label:'火だるまアチチパニック', loop:false, duration:1.90,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var k = tv(el, [[0,0],[0.14,1],[1.56,1],[1.90,0]]);
var win = tv(el, [[0.14,0],[0.26,1],[1.42,1],[1.56,0]]);
var hop = (1 - Math.cos(el * 18.0)) * 0.5 * win;
var sw = Math.sin(el * 12.0) * win;
var pat = Math.sin(el * 26.0) * win;
b('hips', 8 * k, 8 * sw, 6 * sw, w);
b('spine', 14 * k, -10 * sw, -4 * sw, w);
b('chest', 10 * k, -8 * sw, 0, w);
b('head', -6 * k, 10 * sw, 6 * sw, w);
b('rightUpperArm', -70 + 36 * k - 28 * pat, 0, 5 - 30 * k - 14 * sw, w);
b('rightLowerArm', 0, 0, 15 + 78 * k - 34 * pat, w);
b('leftUpperArm', -72 + 36 * k + 28 * pat, 0, -6 + 30 * k - 14 * sw, w);
b('leftLowerArm', 0, 0, -14 - 78 * k - 34 * pat, w);
b('leftUpperLeg', -38 * Math.max(0, sw) - 14 * hop, 0, 4 * k, w);
b('rightUpperLeg', -38 * Math.max(0, -sw) - 14 * hop, 0, -4 * k, w);
b('leftLowerLeg', 2 + 64 * Math.max(0, sw) + 28 * hop, 0, 0, w);
b('rightLowerLeg', 2 + 64 * Math.max(0, -sw) + 28 * hop, 0, 0, w);
if (hips){
hips.obj.position.y += (0.11 * hop - 0.03 * k) * w;
}
}},

{ id:'react_shock_electrocute', label:'ビリビリ硬直→脱力', loop:false, duration:1.85,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var zap = tv(el, [[0,0],[0.10,1],[1.02,1],[1.18,0]]);
var vib = Math.sin(el * 58.0) * tv(el, [[0.08,0],[0.18,1],[0.98,1],[1.10,0]]);
var slump = tv(el, [[1.08,0],[1.32,1],[1.58,0.85],[1.85,0]]);
b('hips', -6 * zap + 8 * slump, 4 * vib, 3 * vib, w);
b('spine', -10 * zap + 22 * slump, 5 * vib, 4 * vib, w);
b('chest', -8 * zap + 16 * slump, -5 * vib, 4 * vib, w);
b('neck', -6 * zap + 10 * slump, 0, 0, w);
b('head', -12 * zap + 18 * slump, 8 * vib, 6 * vib, w);
b('rightUpperArm', -70 - 18 * zap + 10 * slump + 6 * vib, 0, 5 - 42 * zap + 6 * slump, w);
b('rightLowerArm', 0, 0, 15 + 32 * zap - 10 * slump + 8 * vib, w);
b('leftUpperArm', -72 - 18 * zap + 10 * slump - 6 * vib, 0, -6 + 42 * zap - 6 * slump, w);
b('leftLowerArm', 0, 0, -14 - 32 * zap + 10 * slump - 8 * vib, w);
b('leftUpperLeg', -8 * zap - 16 * slump, 0, 6 * zap, w);
b('rightUpperLeg', -8 * zap - 16 * slump, 0, -6 * zap, w);
b('leftLowerLeg', 2 + 12 * zap + 28 * slump, 0, 0, w);
b('rightLowerLeg', 2 + 12 * zap + 28 * slump, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.02 * zap - 0.05 * slump) * w;
}
}},

{ id:'react_freeze_shiver', label:'カチンコチン氷結→解凍', loop:false, duration:2.10,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var frz = tv(el, [[0,0],[0.12,1],[1.62,1],[2.10,0]]);
var sh = Math.sin(el * 44.0) * tv(el, [[0.92,0],[1.08,1],[1.64,1],[1.82,0]]);
b('hips', 4 * frz, -14 * frz, -6 * frz + 2 * sh, w);
b('spine', 10 * frz, 10 * frz + 2 * sh, 6 * frz, w);
b('chest', 8 * frz, 8 * frz - 2 * sh, 4 * frz, w);
b('head', -6 * frz, 12 * frz + 4 * sh, -8 * frz, w);
b('rightUpperArm', -70 - 46 * frz + 4 * sh, 0, 5 - 32 * frz, w);
b('rightLowerArm', 0, 0, 15 + 64 * frz + 6 * sh, w);
b('leftUpperArm', -72 - 22 * frz - 4 * sh, 0, -6 + 26 * frz, w);
b('leftLowerArm', 0, 0, -14 - 58 * frz - 6 * sh, w);
b('rightUpperLeg', -34 * frz, 0, -6 * frz, w);
b('rightLowerLeg', 2 + 64 * frz, 0, 0, w);
b('leftLowerLeg', 2 + 10 * frz, 0, 0, w);
if (hips){
hips.obj.position.y += -0.02 * frz * w;
}
}},

{ id:'react_stun_dizzy_loop', label:'ピヨりめまいフラフラ（ループ）', loop:true, duration:2.00,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var p = (el / 2.00) * Math.PI * 2;
var s = Math.sin(p), c0 = Math.cos(p);
b('hips', 6 + 4 * c0, 10 * s, 8 * s, w);
b('spine', 14 + 6 * c0, -6 * s, 10 * s, w);
b('chest', 10 + 4 * c0, -4 * s, 8 * s, w);
b('neck', 6, 0, 0, w);
b('head', 12 + 6 * c0, -12 * s, -10 * s, w);
b('rightUpperArm', -70 + 8, 0, 5 - 12 + 8 * s, w);
b('rightLowerArm', 0, 0, 15 + 14, w);
b('leftUpperArm', -72 + 8, 0, -6 + 12 + 8 * s, w);
b('leftLowerArm', 0, 0, -14 - 14, w);
b('leftUpperLeg', -16, 0, 8, w);
b('rightUpperLeg', -16, 0, -8, w);
b('leftLowerLeg', 2 + 28, 0, 0, w);
b('rightLowerLeg', 2 + 28, 0, 0, w);
if (hips){
hips.obj.position.y += -0.05 * w;
hips.obj.position.x += 0.05 * s * w;
}
}},

{ id:'react_hit_light', label:'軽ヒットのけぞり', loop:false, duration:0.70,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var hit = tv(el, [[0,0],[0.12,1],[0.34,0.65],[0.70,0]]);
b('hips', -8 * hit, 8 * hit, 0, w);
b('spine', -18 * hit, -6 * hit, 0, w);
b('chest', -14 * hit, -6 * hit, 0, w);
b('neck', -8 * hit, 0, 0, w);
b('head', -16 * hit, 8 * hit, 6 * hit, w);
b('rightUpperArm', -70 + 12 * hit, 0, 5 - 24 * hit, w);
b('rightLowerArm', 0, 0, 15 + 24 * hit, w);
b('leftUpperArm', -72 + 12 * hit, 0, -6 + 24 * hit, w);
b('leftLowerArm', 0, 0, -14 - 24 * hit, w);
b('leftUpperLeg', -14 * hit, 0, 4 * hit, w);
b('rightUpperLeg', 14 * hit, 0, -4 * hit, w);
b('leftLowerLeg', 2 + 16 * hit, 0, 0, w);
b('rightLowerLeg', 2 + 22 * hit, 0, 0, w);
if (hips){
hips.obj.position.y += -0.03 * hit * w;
hips.obj.position.z += -0.16 * hit * w;
}
}},

{ id:'react_hit_heavy', label:'強吹っ飛び〜ダウン復帰', loop:false, duration:1.75,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var gut = tv(el, [[0,0],[0.14,1],[0.30,0]]);
var fly = tv(el, [[0.20,0],[0.48,1],[1.10,1],[1.42,0]]);
var getup = tv(el, [[1.05,0],[1.32,1],[1.75,0]]);
var airY = tv(el, [[0.20,0],[0.38,1],[0.56,0]]);
var downY = tv(el, [[0.42,0],[0.64,1],[1.12,1],[1.44,0]]);
var backZ = tv(el, [[0.18,0],[0.62,1],[1.15,0.9],[1.75,0]]);
b('hips', 12 * gut - 82 * fly + 16 * getup, 0, 0, w);
b('spine', 24 * gut - 12 * fly + 24 * getup, 0, 0, w);
b('chest', 18 * gut - 8 * fly + 16 * getup, 0, 0, w);
b('head', 14 * gut + 12 * fly + 8 * getup, 0, 0, w);
b('rightUpperArm', -70 - 30 * gut - 24 * fly - 24 * getup, -14 * gut, 5 + 16 * gut - 44 * fly, w);
b('rightLowerArm', 0, 0, 15 + 78 * gut + 18 * fly + 42 * getup, w);
b('leftUpperArm', -72 - 30 * gut - 24 * fly - 24 * getup, 14 * gut, -6 - 16 * gut + 44 * fly, w);
b('leftLowerArm', 0, 0, -14 - 78 * gut - 18 * fly - 42 * getup, w);
b('leftUpperLeg', -26 * gut - 18 * fly - 26 * getup, 0, 8 * fly, w);
b('rightUpperLeg', -26 * gut - 26 * fly - 26 * getup, 0, -8 * fly, w);
b('leftLowerLeg', 2 + 44 * gut + 24 * fly + 46 * getup, 0, 0, w);
b('rightLowerLeg', 2 + 44 * gut + 36 * fly + 46 * getup, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * gut + 0.14 * airY - 0.45 * downY - 0.10 * getup) * w;
hips.obj.position.z += -0.62 * backZ * w;
}
}},

{ id:'react_ukemi_air', label:'空中吹っ飛び受け身', loop:false, duration:1.25,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var blow = tv(el, [[0,0],[0.18,1],[0.34,0]]);
var tuck = tv(el, [[0.24,0],[0.44,1],[0.76,1],[0.94,0]]);
var land = tv(el, [[0.82,0],[0.98,1],[1.25,0]]);
var flipX = (el < 0.84)? tv(el, [[0.26,0],[0.84,1]]) * -360.0: 0.0;
b('hips', flipX - 36 * blow + 10 * land, 0, 0, w);
b('spine', -12 * blow + 28 * tuck + 16 * land, 0, 0, w);
b('chest', -8 * blow + 22 * tuck + 12 * land, 0, 0, w);
b('head', 8 * blow + 16 * tuck - 6 * land, 0, 0, w);
b('rightUpperArm', -70 - 30 * blow - 42 * tuck - 20 * land, -14 * tuck, 5 - 32 * blow + 18 * tuck - 14 * land, w);
b('rightLowerArm', 0, 0, 15 + 24 * blow + 86 * tuck + 58 * land, w);
b('leftUpperArm', -72 - 30 * blow - 42 * tuck - 20 * land, 14 * tuck, -6 + 32 * blow - 18 * tuck + 14 * land, w);
b('leftLowerArm', 0, 0, -14 - 24 * blow - 86 * tuck - 58 * land, w);
b('leftUpperLeg', -20 * blow - 62 * tuck - 28 * land, 0, 6 * land, w);
b('rightUpperLeg', -20 * blow - 62 * tuck - 18 * land, 0, -6 * land, w);
b('leftLowerLeg', 2 + 32 * blow + 102 * tuck + 48 * land, 0, 0, w);
b('rightLowerLeg', 2 + 32 * blow + 102 * tuck + 36 * land, 0, 0, w);
if (hips){
hips.obj.position.y += (0.16 * blow + 0.24 * tuck - 0.09 * land) * w;
hips.obj.position.z += -0.34 * tv(el, [[0,0],[0.45,1],[1.25,0]]) * w;
}
}},

{ id:'react_knockdown_wakeup', label:'ダウン→跳ね起き（キップアップ）', loop:false, duration:1.55,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var down = tv(el, [[0,0],[0.24,1],[0.48,1],[0.66,0]]);
var kip = tv(el, [[0.46,0],[0.72,1],[1.06,1],[1.24,0]]);
var land = tv(el, [[1.00,0],[1.16,1],[1.55,0]]);
b('hips', -82 * down - 18 * kip + 10 * land, 0, 0, w);
b('spine', 14 * down + 18 * kip + 12 * land, 0, 0, w);
b('chest', 10 * down + 14 * kip + 10 * land, 0, 0, w);
b('head', 18 * down + 10 * kip, 0, 0, w);
b('rightUpperArm', -70 - 64 * down + 12 * kip - 18 * land, 0, 5 - 24 * (down + kip), w);
b('rightLowerArm', 0, 0, 15 + 32 * down + 48 * kip + 52 * land, w);
b('leftUpperArm', -72 - 64 * down + 12 * kip - 18 * land, 0, -6 + 24 * (down + kip), w);
b('leftLowerArm', 0, 0, -14 - 32 * down - 48 * kip - 52 * land, w);
b('leftUpperLeg', -30 * down - 64 * kip - 24 * land, 0, 5 * land, w);
b('rightUpperLeg', -30 * down - 54 * kip - 24 * land, 0, -5 * land, w);
b('leftLowerLeg', 2 + 52 * down + 18 * kip + 42 * land, 0, 0, w);
b('rightLowerLeg', 2 + 52 * down + 24 * kip + 42 * land, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.44 * down + 0.16 * kip - 0.08 * land) * w;
}
}},

{ id:'react_poison_weak', label:'ゼェハァ膝つき脱力', loop:false, duration:2.10,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var k = tv(el, [[0,0],[0.35,1],[1.65,1],[2.10,0]]);
var pant = Math.sin((el - 0.35) * 8.5) * tv(el, [[0.32,0],[0.50,1],[1.55,1],[1.75,0]]);
b('hips', 10 * k, 0, 0, w);
b('spine', 24 * k + 3 * pant, 0, 0, w);
b('chest', 18 * k + 4 * pant, 0, 0, w);
b('neck', 8 * k + 2 * pant, 0, 0, w);
b('head', 12 * k + 4 * pant, 0, 6 * k, w);
b('rightUpperArm', -70 - 24 * k, -8 * k, 5 - 10 * k, w);
b('rightLowerArm', 0, 0, 15 + 36 * k, w);
b('leftUpperArm', -72 - 24 * k, 8 * k, -6 + 10 * k, w);
b('leftLowerArm', 0, 0, -14 - 36 * k, w);
b('leftUpperLeg', -36 * k, 0, 6 * k, w);
b('rightUpperLeg', -16 * k, 0, -6 * k, w);
b('leftLowerLeg', 2 + 64 * k, 0, 0, w);
b('rightLowerLeg', 2 + 34 * k, 0, 0, w);
b('leftFoot', -22 * k, 0, 0, w);
if (hips){
hips.obj.position.y += -0.14 * k * w;
}
}}
]);

})(window.VRMViewer = window.VRMViewer || {});
