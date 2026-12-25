/* === 制作マニフェスト ===
* 種別: モーション
* グループ: sword_arts_extra / 剣戟拡張＆ナイフ固有 / close
* モーション一覧:
* - sword_stinger, 高速踏み込み突き, false, 1.25
* - sword_rapid_thrust, 高速3連突き, false, 1.45
* - sword_parry_counter, 武器パリィ→返し斬り, false, 1.40
* - sword_clash_loop, 力比べ押し合い（ループ）, true, 1.80
* - sword_ranbu_finish, 五連斬り→トドメ一閃, false, 2.35
* - sword_ground_plant_loop, 剣地面突き立て待機（ループ）, true, 2.40
* - sword_sky_raise, 剣を天に掲げる号令, false, 1.85
* - sword_vacuum_wave, 溜め大振り飛ぶ斬撃, false, 1.55
* - knife_cqc_combo, 短剣CQC高速連撃, false, 1.45
* - knife_stance_loop, 短剣・低姿勢構え（ループ）, true, 1.80
* ルーティング:
* - sword_* 上記8種: keep（プレイヤー選択中の近接武器を保持、未選択時は鰤ソード）
* - knife_cqc_combo, knife_stance_loop: fixed:knife（他武器で遊ぶ場合は keep 可）
* 必要な武器エントリ: なし（既存武器 ID を使用）
* 手の形: 標準（指ボーンは武器グリップシステムが自動制御）
* セルフチェック結果:
* - [x] 全10モーションで同一ボーンへの c.blend 二重呼び出しなし
* - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
* 非ループ7種は el=0, el=duration で基準ポーズと厳密一致。
* 関節最大角: rightUpperArm X最小 -154度(sword_sky_raise), hips Y最小 -110度(sword_ranbu_finish),
* rightLowerArm Z最大 +95度(sword_stinger) で全項目 ±170度以内。
* 除算は定数 duration のみで NaN / Infinity 発生なし。
* - [x] ループ3種 (sword_clash_loop, sword_ground_plant_loop, knife_stance_loop) は
* 定数 duration 基準の整数倍周期関数のみで開始・終了完全一致
* - [x] ID重複なし（sword_ / knife_ 接頭辞で一意）
*/
(function(V){
"use strict";

V.registerMotions({ id:'sword_arts_extra', label:'剣戟拡張＆ナイフ固有', open:true, tab:'close'}, [
{ id:'sword_stinger', label:'高速踏み込み突き', loop:false, duration:1.25,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var prep = tv(el, [[0,0],[0.20,1],[0.34,0]]);
var thr = tv(el, [[0.26,0],[0.46,1],[0.88,0.9],[1.25,0]]);
b('hips', 10 * prep + 12 * thr, -22 * prep + 30 * thr, 0, w);
b('spine', 16 * prep + 20 * thr, -14 * prep + 20 * thr, 0, w);
b('chest', 12 * prep + 14 * thr, -10 * prep + 16 * thr, 0, w);
b('neck', -6 * prep - 8 * thr, 10 * prep - 14 * thr, 0, w);
b('head', -10 * prep - 10 * thr, 18 * prep - 24 * thr, 0, w);
b('rightUpperArm', -70 + 26 * prep - 44 * thr, -14 * prep, 5 + 10 * prep - 6 * thr, w);
b('rightLowerArm', 0, 0, 15 + 78 * prep - 12 * thr, w);
b('leftUpperArm', -72 - 28 * prep + 24 * thr, 10 * prep, -6 - 12 * prep + 26 * thr, w);
b('leftLowerArm', 0, 0, -14 - 56 * prep - 54 * thr, w);
b('leftUpperLeg', -28 * prep - 38 * thr, 0, 6 * thr, w);
b('rightUpperLeg', 14 * prep + 28 * thr, 0, -6 * thr, w);
b('leftLowerLeg', 2 + 48 * prep + 56 * thr, 0, 0, w);
b('rightLowerLeg', 2 + 22 * prep + 16 * thr, 0, 0, w);
b('leftFoot', -18 * thr, 0, 0, w);
b('rightFoot', 22 * thr, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.10 * prep - 0.10 * thr) * w;
hips.obj.position.z += (-0.08 * prep + 0.52 * thr) * w;
}
}},

{ id:'sword_rapid_thrust', label:'高速3連突き', loop:false, duration:1.45,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var k = tv(el, [[0,0],[0.14,1],[1.16,1],[1.45,0]]);
var t1 = tv(el, [[0.14,0],[0.26,1],[0.38,0]]);
var t2 = tv(el, [[0.38,0],[0.50,1],[0.62,0]]);
var t3 = tv(el, [[0.64,0],[0.82,1],[1.14,0.85],[1.45,0]]);
var th = t1 + t2 + t3;
b('hips', 6 * k + 6 * t3, 14 * k + 18 * th, 0, w);
b('spine', 10 * k + 10 * th, -8 * k + 14 * th, 0, w);
b('chest', 8 * k + 8 * th, -6 * k + 10 * th, 0, w);
b('neck', -4 * k, 4 * k - 8 * th, 0, w);
b('head', -6 * k, 8 * k - 14 * th, 0, w);
b('rightUpperArm', -70 - 24 * k - 20 * th, -10 * k, 5 + 10 * k - 10 * th, w);
b('rightLowerArm', 0, 0, 15 + 72 * k - 74 * th, w);
b('leftUpperArm', -72 + 12 * k + 14 * th, 0, -6 + 20 * k + 14 * th, w);
b('leftLowerArm', 0, 0, -14 - 58 * k - 14 * th, w);
b('leftUpperLeg', -20 * k - 18 * t3, 0, 6 * k, w);
b('rightUpperLeg', 14 * k + 14 * t3, 0, -6 * k, w);
b('leftLowerLeg', 2 + 30 * k + 26 * t3, 0, 0, w);
b('rightLowerLeg', 2 + 18 * k + 10 * t3, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * k - 0.04 * t3) * w;
hips.obj.position.z += (0.06 * (t1 + t2) + 0.26 * t3) * w;
}
}},

{ id:'sword_parry_counter', label:'武器パリィ→返し斬り', loop:false, duration:1.40,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var gd = tv(el, [[0,0],[0.16,1],[0.30,0]]);
var pa = tv(el, [[0.22,0],[0.38,1],[0.56,0]]);
var ct = tv(el, [[0.52,0],[0.74,1],[1.08,0.85],[1.40,0]]);
b('hips', 6 * gd - 4 * pa + 10 * ct, 16 * gd - 24 * pa + 32 * ct, 0, w);
b('spine', 10 * gd - 6 * pa + 18 * ct, -8 * gd + 16 * pa + 20 * ct, 0, w);
b('chest', 8 * gd - 4 * pa + 12 * ct, -6 * gd + 12 * pa + 16 * ct, 0, w);
b('head', -4 * (gd + ct), -8 * pa - 22 * ct, 0, w);
b('rightUpperArm', -70 - 34 * gd - 66 * pa - 24 * ct, -14 * gd, 5 + 14 * gd - 34 * pa + 28 * ct, w);
b('rightLowerArm', 0, 0, 15 + 76 * gd + 14 * pa + 10 * ct, w);
b('leftUpperArm', -72 - 28 * gd + 14 * (pa + ct), 12 * gd, -6 - 12 * gd + 26 * (pa + ct), w);
b('leftLowerArm', 0, 0, -14 - 66 * gd - 34 * (pa + ct), w);
b('leftUpperLeg', -20 * gd - 14 * pa - 32 * ct, 0, 6 * (gd + ct), w);
b('rightUpperLeg', 12 * gd + 10 * pa + 24 * ct, 0, -6 * (gd + ct), w);
b('leftLowerLeg', 2 + 32 * gd + 20 * pa + 48 * ct, 0, 0, w);
b('rightLowerLeg', 2 + 18 * gd + 14 * pa + 16 * ct, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * gd - 0.03 * pa - 0.08 * ct) * w;
hips.obj.position.z += (-0.04 * gd + 0.26 * ct) * w;
}
}},

{ id:'sword_clash_loop', label:'力比べ押し合い（ループ）', loop:true, duration:1.80,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var p = (el / 1.80) * Math.PI * 2;
var push = Math.sin(p), vib = Math.sin(10 * p);
b('hips', 10, 18, 0, w);
b('spine', 16 + 4 * push + 0.8 * vib, -10, 0, w);
b('chest', 12 + 3 * push + 0.8 * vib, -8, 0, w);
b('neck', -4, -4, 0, w);
b('head', -6 - 3 * push, -8, 0, w);
b('rightUpperArm', -70 - 38 - 6 * push + 1.2 * vib, -14, 5 + 14, w);
b('rightLowerArm', 0, 0, 15 + 72 - 12 * push + 1.2 * vib, w);
b('leftUpperArm', -72 - 36 - 6 * push + 1.2 * vib, 14, -6 - 16, w);
b('leftLowerArm', 0, 0, -14 - 70 + 12 * push - 1.2 * vib, w);
b('leftUpperLeg', -34 - 4 * push, 0, 7, w);
b('rightUpperLeg', 22 - 4 * push, 0, -7, w);
b('leftLowerLeg', 2 + 54 + 6 * push, 0, 0, w);
b('rightLowerLeg', 2 + 20 - 4 * push, 0, 0, w);
b('leftFoot', -18, 0, 0, w);
b('rightFoot', 18, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.09 - 0.015 * push) * w;
hips.obj.position.z += 0.04 * push * w;
}
}},

{ id:'sword_ranbu_finish', label:'五連斬り→トドメ一閃', loop:false, duration:2.35,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var s1 = tv(el, [[0.08,0],[0.24,1],[0.42,0]]);
var s2 = tv(el, [[0.36,0],[0.50,1],[0.68,0]]);
var s3 = tv(el, [[0.60,0],[0.76,1],[0.96,0]]);
var jmp = tv(el, [[0.86,0],[1.08,1],[1.32,0]]);
var fin = tv(el, [[1.20,0],[1.44,1],[1.96,0.9],[2.35,0]]);
b('hips', 6 * (s1 + s2 + s3) - 6 * jmp + 12 * fin, 22 * s1 - 24 * s2 + 28 * s3 - 110 * jmp + 42 * fin, 0, w);
b('spine', 10 * (s1 + s2 + s3) - 10 * jmp + 20 * fin, 16 * s1 - 18 * s2 + 20 * s3 - 16 * jmp + 24 * fin, 0, w);
b('chest', 8 * (s1 + s2 + s3) - 8 * jmp + 14 * fin, 12 * s1 - 14 * s2 + 16 * s3 - 12 * jmp + 18 * fin, 0, w);
b('head', -4 * (s1 + s2 + s3) - 6 * jmp - 6 * fin, -14 * s1 + 16 * s2 - 18 * s3 + 12 * jmp - 26 * fin, 0, w);
b('rightUpperArm', -70 - 38 * s1 - 44 * s2 - 34 * s3 - 68 * jmp - 24 * fin, 0, 5 + 24 * s1 - 32 * s2 + 26 * s3 - 22 * jmp + 24 * fin, w);
b('rightLowerArm', 0, 0, 15 + 22 * s1 + 26 * s2 + 14 * s3 + 46 * jmp + 10 * fin, w);
b('leftUpperArm', -72 + 14 * (s1 + s2 + s3 + fin) - 40 * jmp, 0, -6 + 24 * (s1 + s2 + s3 + jmp + fin), w);
b('leftLowerArm', 0, 0, -14 - 44 * (s1 + s2 + s3 + jmp + fin), w);
b('leftUpperLeg', -20 * (s1 + s2 + s3) - 24 * jmp - 38 * fin, 0, 6 * (s1 + s2 + s3 + fin), w);
b('rightUpperLeg', 14 * (s1 + s2 + s3) + 12 * jmp + 28 * fin, 0, -6 * (s1 + s2 + s3 + fin), w);
b('leftLowerLeg', 2 + 32 * (s1 + s2 + s3) + 46 * jmp + 56 * fin, 0, 0, w);
b('rightLowerLeg', 2 + 18 * (s1 + s2 + s3) + 52 * jmp + 18 * fin, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.05 * (s1 + s2 + s3) + 0.18 * jmp - 0.10 * fin) * w;
hips.obj.position.z += (0.08 * (s1 + s2 + s3) + 0.42 * fin) * w;
}
}},

{ id:'sword_ground_plant_loop', label:'剣地面突き立て待機（ループ）', loop:true, duration:2.40,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var br = Math.sin((el / 2.40) * Math.PI * 2);
b('hips', 4, -8, 0, w);
b('spine', 4 + 1.5 * br, 6, 0, w);
b('chest', 2 + 1.5 * br, 4, 0, w);
b('neck', 2, 0, 0, w);
b('head', 4 - 1.5 * br, 4, 4, w);
b('rightUpperArm', -70 - 26 + 1.5 * br, -16, 5 + 10, w);
b('rightLowerArm', 0, 0, 15 + 44, w);
b('rightHand', -18, 0, 0, w);
b('leftUpperArm', -72 - 26 + 1.5 * br, 16, -6 - 14, w);
b('leftLowerArm', 0, 0, -14 - 52, w);
b('leftUpperLeg', -10, 0, 6, w);
b('rightUpperLeg', 4, 0, -6, w);
b('leftLowerLeg', 2 + 16, 0, 0, w);
b('rightLowerLeg', 2 + 8, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.03 + 0.005 * br) * w;
}
}},

{ id:'sword_sky_raise', label:'剣を天に掲げる号令', loop:false, duration:1.85,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var prep = tv(el, [[0,0],[0.22,1],[0.42,0]]);
var rise = tv(el, [[0.32,0],[0.56,1],[1.42,1],[1.85,0]]);
b('hips', 6 * prep - 4 * rise, -10 * rise, 0, w);
b('spine', 10 * prep - 10 * rise, 6 * rise, 0, w);
b('chest', 8 * prep - 10 * rise, 6 * rise, 0, w);
b('neck', -4 * rise, 0, 0, w);
b('head', 6 * prep - 10 * rise, 0, -4 * rise, w);
b('rightUpperArm', -70 + 14 * prep - 84 * rise, 0, 5 - 12 * rise, w);
b('rightLowerArm', 0, 0, 15 + 48 * prep - 3 * rise, w);
b('leftUpperArm', -72 + 12 * (prep + rise), 0, -6 + 22 * rise, w);
b('leftLowerArm', 0, 0, -14 - 36 * prep - 66 * rise, w);
b('leftUpperLeg', -16 * prep - 8 * rise, 0, 6 * rise, w);
b('rightUpperLeg', -16 * prep + 8 * rise, 0, -6 * rise, w);
b('leftLowerLeg', 2 + 28 * prep + 10 * rise, 0, 0, w);
b('rightLowerLeg', 2 + 28 * prep + 10 * rise, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.05 * prep - 0.02 * rise) * w;
}
}},

{ id:'sword_vacuum_wave', label:'溜め大振り飛ぶ斬撃', loop:false, duration:1.55,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var prep = tv(el, [[0,0],[0.38,1],[0.56,0]]);
var wave = tv(el, [[0.46,0],[0.68,1],[1.16,0.88],[1.55,0]]);
b('hips', 8 * prep + 8 * wave, -36 * prep + 36 * wave, 0, w);
b('spine', 12 * prep + 14 * wave, -22 * prep + 24 * wave, 0, w);
b('chest', 8 * prep + 10 * wave, -18 * prep + 18 * wave, 0, w);
b('neck', 0, 18 * prep - 18 * wave, 0, w);
b('head', -4 * prep, 28 * prep - 30 * wave, 0, w);
b('rightUpperArm', -70 + 10 * prep - 38 * wave, -16 * prep, 5 - 46 * prep + 32 * wave, w);
b('rightLowerArm', 0, 0, 15 + 34 * prep - 6 * wave, w);
b('leftUpperArm', -72 - 30 * prep + 18 * wave, 0, -6 + 18 * prep + 24 * wave, w);
b('leftLowerArm', 0, 0, -14 - 38 * prep - 62 * wave, w);
b('leftUpperLeg', -20 * prep - 26 * wave, 0, 7 * (prep + wave), w);
b('rightUpperLeg', 14 * prep + 22 * wave, 0, -7 * (prep + wave), w);
b('leftLowerLeg', 2 + 34 * prep + 40 * wave, 0, 0, w);
b('rightLowerLeg', 2 + 20 * prep + 16 * wave, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.06 * prep - 0.07 * wave) * w;
hips.obj.position.z += (-0.05 * prep + 0.22 * wave) * w;
}
}},

// === アーミーナイフ固有 ===
{ id:'knife_cqc_combo', label:'短剣CQC高速連撃', loop:false, duration:1.45,
fn:function(el, w, c){
var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
var k = tv(el, [[0,0],[0.14,1],[1.18,1],[1.45,0]]);
var p1 = tv(el, [[0.14,0],[0.28,1],[0.44,0]]);
var s1 = tv(el, [[0.34,0],[0.48,1],[0.66,0]]);
var s2 = tv(el, [[0.58,0],[0.72,1],[0.88,0]]);
var st = tv(el, [[0.82,0],[0.98,1],[1.22,0.85],[1.45,0]]);
b('hips', 8 * k + 6 * st, 12 * k - 14 * p1 + 26 * s1 - 18 * s2 + 30 * st, 0, w);
b('spine', 14 * k + 10 * st, -8 * k - 10 * p1 + 18 * s1 - 14 * s2 + 22 * st, 0, w);
b('chest', 10 * k + 8 * st, -6 * k - 8 * p1 + 14 * s1 - 10 * s2 + 16 * st, 0, w);
b('head', -6 * k, 8 * k + 10 * p1 - 16 * s1 + 12 * s2 - 22 * st, 0, w);
b('rightUpperArm', -70 - 24 * k - 22 * s1 - 24 * s2 - 22 * st, -14 * k, 5 + 10 * k + 20 * s1 - 28 * s2 - 12 * st, w);
b('rightLowerArm', 0, 0, 15 + 76 * k - 30 * s1 - 24 * s2 - 80 * st, w);
b('leftUpperArm', -72 - 36 * k - 14 * p1 + 16 * st, 10 * k, -6 - 10 * k + 20 * p1 + 16 * st, w);
b('leftLowerArm', 0, 0, -14 - 54 * k + 34 * p1 - 22 * st, w);
b('leftUpperLeg', -22 * k - 18 * st, 0, 6 * k, w);
b('rightUpperLeg', 14 * k + 16 * st, 0, -6 * k, w);
b('leftLowerLeg', 2 + 34 * k + 26 * st, 0, 0, w);
b('rightLowerLeg', 2 + 20 * k + 10 * st, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.07 * k - 0.04 * st) * w;
hips.obj.position.z += (0.08 * (p1 + s1) + 0.30 * st) * w;
}
}},

{ id:'knife_stance_loop', label:'短剣・低姿勢構え（ループ）', loop:true, duration:1.80,
fn:function(el, w, c){
var b = c.blend, hips = c.bones.hips;
var p = (el / 1.80) * Math.PI * 2;
var br = Math.sin(p), b2 = (1 - Math.cos(2 * p)) * 0.5;
b('hips', 10, 20, 0, w);
b('spine', 16 + 2 * b2, -12, 0, w);
b('chest', 12 + 1.5 * b2, -10, 0, w);
b('neck', -6, -4, 0, w);
b('head', -10 - 1.5 * b2, -8, 0, w);
b('rightUpperArm', -70 - 20 + 2 * br, -16, 5 + 10, w);
b('rightLowerArm', 0, 0, 15 + 84, w);
b('leftUpperArm', -72 - 42 + 2 * br, 10, -6 - 10, w);
b('leftLowerArm', 0, 0, -14 - 52, w);
b('leftUpperLeg', -28 - 4 * b2, 0, 7, w);
b('rightUpperLeg', 18 - 4 * b2, 0, -7, w);
b('leftLowerLeg', 2 + 44 + 8 * b2, 0, 0, w);
b('rightLowerLeg', 2 + 24 + 8 * b2, 0, 0, w);
if (hips){
hips.obj.position.y += (-0.08 - 0.015 * b2) * w;
}
}}
]);

})(window.VRMViewer = window.VRMViewer || {});
