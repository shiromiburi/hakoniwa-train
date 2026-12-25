/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: kick_melee_arts / 足技・投げ技アクション / melee
 * モーション一覧:
 *   - melee_roundhouse_combo, 回し蹴り→二段蹴り, false, 1.45
 *   - melee_somersault_kick, サマーソルトキック, false, 1.35
 *   - melee_dropkick, ドロップキック, false, 1.40 ※統合時に melee_dropkick_arts へ改名 (下記注記)
 *   - melee_ippon_seoi, 一本背負い投げ, false, 1.65
 *   - melee_giant_swing, ジャイアントスイング回転投げ, false, 1.95
 * ルーティング: 上記5種すべて none（既存の徒手 melee_* 慣習に準拠）
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全5モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         全5種が el=0, el=duration で基準ポーズと厳密一致。
 *         関節角: 360度宙返り/回転を行う melee_somersault_kick (hips X=-360), melee_giant_swing (hips Y=+360) は
 *         意図的な単軸1回転であり他2軸を0に固定（フェード区間外で回転し終了時は0）。
 *         他関節はすべて ±170度以内（最大: melee_ippon_seoi hips Y=+155度, melee_roundhouse_combo rightUpperLeg X=-102度）。
 *         除算を使用せず NaN / Infinity 発生なし。
 *   - [x] ループモーションなし（全5種 loop:false）
 *   - [x] ID重複なし（melee_ 接頭辞で既存と重複なし）
 * 【v23統合注記】 melee_dropkick は既存 melee.js (melee_special) に同名IDが存在したため
 *   統合側で melee_dropkick_arts に改名した (内容・duration 1.40 は無変更)。他9種は無変更。
 */
(function(V){
"use strict";

V.registerMotions({ id:'kick_melee_arts', label:'足技・投げ技アクション', open:true, tab:'melee'}, [
  { id:'melee_roundhouse_combo', label:'回し蹴り→二段蹴り', loop:false, duration:1.45,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k1 = tv(el, [[0,0],[0.16,1],[0.42,1],[0.56,0]]);
      var k2 = tv(el, [[0.52,0],[0.76,1],[1.06,0.92],[1.45,0]]);
      var jmp = tv(el, [[0.52,0],[0.78,1],[1.08,0]]);
      b('hips', -10 * k1 - 16 * k2, 48 * k1 + 28 * k2, -16 * k1 - 12 * k2, w);
      b('spine', 6 * k1 - 8 * k2, -14 * k1 - 10 * k2, 14 * k1 + 8 * k2, w);
      b('chest', 4 * k1 - 6 * k2, -12 * k1 - 8 * k2, 10 * k1 + 6 * k2, w);
      b('neck', 0, -10 * k1 - 6 * k2, 0, w);
      b('head', 4 * k1, -22 * k1 - 12 * k2, -8 * k1, w);
      b('rightUpperArm', -70 - 24 * (k1 + k2), -12 * k1, 5 - 18 * k1 + 14 * k2, w);
      b('rightLowerArm', 0, 0, 15 + 78 * (k1 + k2), w);
      b('leftUpperArm', -72 - 30 * (k1 + k2), 12 * k1, -6 + 24 * k1 - 14 * k2, w);
      b('leftLowerArm', 0, 0, -14 - 72 * (k1 + k2), w);
      b('rightUpperLeg', -74 * k1 - 102 * k2, 24 * k1, -34 * k1 - 14 * k2, w);
      b('rightLowerLeg', 2 + 12 * k1 + 6 * k2, 0, 0, w);
      b('rightFoot', 28 * (k1 + k2), 0, 0, w);
      b('leftUpperLeg', -8 * k1 - 48 * jmp, 0, 0, w);
      b('leftLowerLeg', 2 + 14 * k1 + 78 * jmp, 0, 0, w);
      b('leftFoot', 22 * jmp, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.03 * k1 + 0.22 * jmp) * w;
        hips.obj.position.z += (0.10 * k1 + 0.24 * k2) * w;
      }
    }},

  { id:'melee_somersault_kick', label:'サマーソルトキック', loop:false, duration:1.35,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.16,1],[0.26,0]]);
      var air  = tv(el, [[0.20,0],[0.38,1],[0.86,1],[1.02,0]]);
      var land = tv(el, [[0.92,0],[1.06,1],[1.35,0]]);
      var flipX = (el < 0.92) ? tv(el, [[0.22,0],[0.92,1]]) * -360.0 : 0.0;
      b('hips', flipX + 12 * prep + 10 * land, 0, 0, w);
      b('spine', 16 * prep - 18 * air + 14 * land, 0, 0, w);
      b('chest', 12 * prep - 14 * air + 10 * land, 0, 0, w);
      b('neck', -6 * prep - 6 * air, 0, 0, w);
      b('head', -10 * prep - 10 * air + 6 * land, 0, 0, w);
      b('rightUpperArm', -70 + 24 * prep - 72 * air - 14 * land, 0, 5 - 26 * air, w);
      b('rightLowerArm', 0, 0, 15 + 48 * prep + 24 * air + 56 * land, w);
      b('leftUpperArm', -72 + 24 * prep - 72 * air - 14 * land, 0, -6 + 26 * air, w);
      b('leftLowerArm', 0, 0, -14 - 48 * prep - 24 * air - 56 * land, w);
      b('rightUpperLeg', -34 * prep - 92 * air - 24 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 58 * prep + 6 * air + 42 * land, 0, 0, w);
      b('rightFoot', -20 * prep + 26 * air - 16 * land, 0, 0, w);
      b('leftUpperLeg', -34 * prep - 36 * air - 24 * land, 0, 0, w);
      b('leftLowerLeg', 2 + 58 * prep + 76 * air + 42 * land, 0, 0, w);
      b('leftFoot', -20 * prep + 24 * air - 16 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.10 * prep + 0.30 * air - 0.07 * land) * w;
        hips.obj.position.z += 0.18 * tv(el, [[0.22,0],[0.92,1],[1.35,0]]) * w;
      }
    }},

  { id:'melee_dropkick_arts', label:'ドロップキック', loop:false, duration:1.40,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.18,1],[0.30,0]]);
      var kick = tv(el, [[0.24,0],[0.42,1],[0.78,1],[0.98,0]]);
      var land = tv(el, [[0.92,0],[1.08,1],[1.40,0]]);
      b('hips', 10 * prep - 82 * kick + 12 * land, 0, 0, w);
      b('spine', 16 * prep + 10 * kick + 16 * land, 0, 0, w);
      b('chest', 12 * prep + 8 * kick + 12 * land, 0, 0, w);
      b('neck', -6 * prep + 10 * kick, 0, 0, w);
      b('head', -10 * prep + 16 * kick, 0, 0, w);
      b('rightUpperArm', -70 + 22 * prep - 18 * kick, 0, 5 - 42 * kick, w);
      b('rightLowerArm', 0, 0, 15 + 48 * prep + 24 * kick + 48 * land, w);
      b('leftUpperArm', -72 + 22 * prep - 18 * kick, 0, -6 + 42 * kick, w);
      b('leftLowerArm', 0, 0, -14 - 48 * prep - 24 * kick - 48 * land, w);
      b('leftUpperLeg', -34 * prep - 16 * kick - 28 * land, 0, 4 * kick, w);
      b('rightUpperLeg', -34 * prep - 18 * kick - 28 * land, 0, -4 * kick, w);
      b('leftLowerLeg', 2 + 56 * prep + 4 * kick + 48 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 56 * prep + 4 * kick + 48 * land, 0, 0, w);
      b('leftFoot', -18 * prep - 12 * kick - 18 * land, 0, 0, w);
      b('rightFoot', -18 * prep - 12 * kick - 18 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.09 * prep + 0.25 * kick - 0.08 * land) * w;
        hips.obj.position.z += 0.36 * tv(el, [[0.24,0],[0.82,1],[1.40,0]]) * w;
      }
    }},

  { id:'melee_ippon_seoi', label:'一本背負い投げ', loop:false, duration:1.65,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var grab  = tv(el, [[0,0],[0.24,1],[0.48,0]]);
      var turn  = tv(el, [[0.32,0],[0.62,1],[1.22,0.92],[1.65,0]]);
      var thr   = tv(el, [[0.78,0],[1.02,1],[1.32,0.8],[1.65,0]]);
      b('hips', 6 * grab + 10 * turn + 14 * thr, -16 * grab + 155 * turn, 0, w);
      b('spine', 10 * grab + 16 * turn + 28 * thr, -10 * grab + 16 * turn, 0, w);
      b('chest', 8 * grab + 12 * turn + 22 * thr, -8 * grab + 12 * turn, 0, w);
      b('neck', -4 * grab - 6 * thr, 0, 0, w);
      b('head', -6 * grab + 10 * thr, 12 * grab - 14 * turn, 0, w);
      b('rightUpperArm', -70 - 44 * grab - 48 * turn + 18 * thr, -14 * turn, 5 + 16 * turn, w);
      b('rightLowerArm', 0, 0, 15 + 32 * grab + 94 * turn - 28 * thr, w);
      b('leftUpperArm', -72 - 42 * grab - 28 * turn + 10 * thr, 14 * turn, -6 - 18 * turn, w);
      b('leftLowerArm', 0, 0, -14 - 36 * grab - 86 * turn + 24 * thr, w);
      b('leftUpperLeg', -16 * grab - 44 * turn + 16 * thr, 0, 8 * turn, w);
      b('rightUpperLeg', 10 * grab - 40 * turn + 16 * thr, 0, -8 * turn, w);
      b('leftLowerLeg', 2 + 24 * grab + 76 * turn - 40 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 16 * grab + 70 * turn - 36 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.04 * grab - 0.13 * turn + 0.04 * thr) * w;
        hips.obj.position.z += 0.14 * tv(el, [[0.25,0],[0.70,1],[1.65,0]]) * w;
      }
    }},

  { id:'melee_giant_swing', label:'ジャイアントスイング回転投げ', loop:false, duration:1.95,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var grab = tv(el, [[0,0],[0.24,1],[0.42,0]]);
      var spin = tv(el, [[0.32,0],[0.52,1],[1.32,1],[1.56,0]]);
      var rel  = tv(el, [[1.32,0],[1.50,1],[1.72,0.75],[1.95,0]]);
      var spinY = (el < 1.38) ? tv(el, [[0.34,0],[1.38,1]]) * 360.0 : 0.0;
      b('hips', 0, spinY, 0, w);
      b('spine', 22 * grab - 14 * spin + 14 * rel, 0, 0, w);
      b('chest', 16 * grab - 12 * spin + 10 * rel, 0, 0, w);
      b('neck', -8 * grab + 4 * spin, 0, 0, w);
      b('head', -12 * grab + 6 * spin - 6 * rel, 0, 0, w);
      b('rightUpperArm', -70 - 32 * grab - 44 * spin - 36 * rel, -14 * (grab + spin), 5 + 14 * (grab + spin) - 24 * rel, w);
      b('rightLowerArm', 0, 0, 15 + 32 * grab + 10 * spin - 8 * rel, w);
      b('leftUpperArm', -72 - 32 * grab - 44 * spin - 36 * rel, 14 * (grab + spin), -6 - 14 * (grab + spin) + 24 * rel, w);
      b('leftLowerArm', 0, 0, -14 - 32 * grab - 10 * spin + 8 * rel, w);
      b('leftUpperLeg', -28 * grab - 24 * spin - 16 * rel, 0, 12 * (grab + spin), w);
      b('rightUpperLeg', -28 * grab - 24 * spin + 16 * rel, 0, -12 * (grab + spin), w);
      b('leftLowerLeg', 2 + 48 * grab + 42 * spin + 24 * rel, 0, 0, w);
      b('rightLowerLeg', 2 + 48 * grab + 42 * spin + 18 * rel, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.09 * grab - 0.08 * spin - 0.03 * rel) * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
