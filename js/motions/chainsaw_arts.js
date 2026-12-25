/*
 * ============================================================================
 * 制作マニフェスト (Production Manifest)
 * ============================================================================
 * ファイル名     : chainsaw_arts.js
 * 種別           : VRMViewer 武器専用モーションプラグイン
 * グループ       : id='chainsaw_arts', label='チェーンソー技'
 * ルーティング   : fixed:chainsaw (全10モーション共通)
 * 手の形状       : 標準（指ボーンは武器グリップシステム委譲、指ボーン操作なし）
 * ----------------------------------------------------------------------------
 * 収録モーション一覧 (全10種 / 既存3種 cs_rev_up, cs_saw_rush, cs_idle_loop 回避):
 *   1. cs_combo_slash        : 横薙ぎ連撃         (非ループ, 2.20s)
 *   2. cs_overhead_slam      : 縦切り下ろし       (非ループ, 1.60s)
 *   3. cs_thrust_stab        : 突き刺し           (非ループ, 1.50s)
 *   4. cs_spin_slash         : 回転斬り           (非ループ, 1.80s)
 *   5. cs_air_slam           : ジャンプ切り下ろし (非ループ, 1.70s)
 *   6. cs_pull_cut           : 引き切り           (非ループ, 1.60s)
 *   7. cs_ground_drag        : 地面擦り           (非ループ, 1.80s)
 *   8. cs_rev_stance_loop    : 構えループ         (ループ,   2.00s)
 *   9. cs_shoulder_carry_loop: 肩担ぎ歩行ループ   (ループ,   1.60s)
 *  10. cs_finisher           : フィニッシュ       (非ループ, 2.60s)
 * ----------------------------------------------------------------------------
 * セルフチェック結果:
 *   [x] 全10モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   [x] 非ループは el=0 / el=duration で基準ポーズと厳密一致
 *   [x] ループは el=0 / el=duration で完全一致 (duration基準整数倍周期のみ使用)
 *   [x] 関節最大角が ±170度以内 (hips Y最大165度、UpperArm X最小-154度)
 *   [x] ID重複なし（cs_ 接頭辞、既存3種とも重複なし）
 *   [x] NaN / Infinity が出る除算なし（変数除算不使用・定数乗算のみ）
 * ============================================================================
 */
(function(V){
"use strict";

V.registerMotions({ id:'chainsaw_arts', label:'チェーンソー技', open:true, tab:'close' }, [

  // ==========================================================================
  // 1. 横薙ぎ連撃 (cs_combo_slash / 2.20s)
  //    右→左→右の3連撃。各撃に溜めと振り抜き、3撃目は大きく振る。
  // ==========================================================================
  { id:'cs_combo_slash', label:'【チェーンソー】横薙ぎ連撃', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 溜め1 -> 振り1 -> 溜め2 -> 振り2 -> 大溜め3 -> 大振り3 -> フォロースルー -> 戻り
      var hipYaw = tv(el, [
        [0.00, 0], [0.14, -18], [0.28, -32],
        [0.38, 12], [0.48, 34],
        [0.60, 44], [0.72, 48],
        [0.84, -10], [0.96, -44],
        [1.14, -62], [1.30, -68],
        [1.43, 18], [1.55, 68],
        [1.70, 74], [1.85, 58],
        [2.02, 22], [2.20, 0]
      ]);

      var torsoX = tv(el, [
        [0.00, 0], [0.15, 6], [0.28, 10],
        [0.38, 16], [0.48, 14],
        [0.60, 10], [0.72, 12],
        [0.84, 18], [0.96, 16],
        [1.14, 12], [1.30, 8],
        [1.43, 24], [1.55, 22],
        [1.70, 18], [1.85, 12],
        [2.02, 4], [2.20, 0]
      ]);

      // 腕は体幹より約0.04s位相を遅らせる
      var armX = tv(el, [
        [0.00, 0], [0.18, 12], [0.32, 16],
        [0.42, -8], [0.52, -16],
        [0.64, 4], [0.76, 10],
        [0.88, -10], [1.00, -14],
        [1.18, 16], [1.34, 24],
        [1.47, -18], [1.60, -28],
        [1.75, -22], [1.90, -12],
        [2.06, -4], [2.20, 0]
      ]);

      var armY = tv(el, [
        [0.00, 0], [0.18, -22], [0.32, -38],
        [0.42, 15], [0.52, 48],
        [0.64, 58], [0.76, 62],
        [0.88, -12], [1.00, -52],
        [1.18, -64], [1.34, -72],
        [1.47, 18], [1.60, 74],
        [1.75, 78], [1.90, 56],
        [2.06, 18], [2.20, 0]
      ]);

      var step = tv(el, [
        [0.00, 0], [0.15, 0.30], [0.28, 0.40],
        [0.48, 0.70], [0.72, 0.60],
        [0.96, 0.80], [1.15, 0.90], [1.30, 1.00],
        [1.55, 1.20], [1.85, 0.80],
        [2.05, 0.25], [2.20, 0]
      ]);

      var sawEnv = tv(el, [
        [0.00, 0], [0.26, 0.20], [0.38, 0.85], [0.50, 0.60],
        [0.70, 0.30], [0.84, 0.90], [0.98, 0.55],
        [1.28, 0.40], [1.44, 1.00], [1.62, 0.90],
        [1.88, 0.35], [2.08, 0.10], [2.20, 0]
      ]);

      var vib = Math.sin(el * 52) * 2.2 * sawEnv;

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.x += Math.sin(hipYaw * 0.01745) * 0.05 * w;
        hips.obj.position.y += (-0.08 * step) * w;
        hips.obj.position.z += (0.12 * step) * w;
      }

      b('hips', torsoX * 0.15, hipYaw, -hipYaw * 0.06, w);
      b('spine', torsoX * 0.40, hipYaw * 0.35, -armY * 0.06, w);
      b('chest', torsoX * 0.45 + vib * 0.2, hipYaw * 0.45, -armY * 0.08, w);

      // 視線維持（体幹のY回転と前傾を打ち消す）
      b('neck', -torsoX * 0.35, -hipYaw * 0.42, 0, w);
      b('head', -torsoX * 0.45, -hipYaw * 0.48, armY * 0.05, w);

      b('rightShoulder', 0, armY * 0.12, -armX * 0.12, w);
      b('leftShoulder', 0, armY * 0.10, armX * 0.10, w);

      b('rightUpperArm', -70 + armX + vib, armY + vib * 0.4, 5 - armY * 0.15, w);
      b('rightLowerArm', armX * 0.15, armY * 0.18, 15 + armX * 0.25 + vib * 0.5, w);
      b('rightHand', 0, armY * 0.10, vib * 0.6, w);

      b('leftUpperArm', -72 + armX * 0.95 + vib * 0.8, armY * 0.92, -6 - armY * 0.14, w);
      b('leftLowerArm', armX * 0.15, armY * 0.15, -14 - armX * 0.22 - vib * 0.4, w);
      b('leftHand', 0, armY * 0.08, -vib * 0.4, w);

      b('rightUpperLeg', -15 * step + hipYaw * 0.14, -6 * step, -7 * step, w);
      b('rightLowerLeg', 2 + 32 * step, 0, 0, w);
      b('leftUpperLeg', -17 * step - hipYaw * 0.14, 6 * step, 7 * step, w);
      b('leftLowerLeg', 2 + 34 * step, 0, 0, w);
    }},

  // ==========================================================================
  // 2. 縦切り下ろし (cs_overhead_slam / 1.60s)
  //    大上段に振りかぶって一瞬止め、真っ二つに高速で切り下ろす。
  // ==========================================================================
  { id:'cs_overhead_slam', label:'【チェーンソー】縦切り下ろし', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 溜め(0.00-0.62) -> 振り(0.62-0.86) -> フォロースルー(0.86-1.22) -> 戻り(1.22-1.60)
      var bodyPitch = tv(el, [
        [0.00, 0], [0.22, -10], [0.42, -18], [0.58, -16],
        [0.68, 12], [0.80, 28],
        [0.95, 32], [1.15, 24],
        [1.38, 8], [1.60, 0]
      ]);

      // 腕は体幹より遅れて頭上(-152°)で一瞬静止し、一気に切り下ろす(-14°)
      var armPitch = tv(el, [
        [0.00, 0], [0.26, -58], [0.46, -80], [0.62, -82],
        [0.73, -15], [0.84, 52],
        [0.98, 56], [1.18, 46],
        [1.40, 18], [1.60, 0]
      ]);

      var lungeZ = tv(el, [
        [0.00, 0], [0.22, -0.05], [0.45, -0.07], [0.60, -0.06],
        [0.72, 0.10], [0.84, 0.20],
        [1.00, 0.21], [1.20, 0.16],
        [1.40, 0.05], [1.60, 0]
      ]);

      var sinkY = tv(el, [
        [0.00, 0], [0.22, 0.02], [0.45, 0.03], [0.60, 0.01],
        [0.72, -0.08], [0.84, -0.17],
        [0.98, -0.19], [1.18, -0.14],
        [1.40, -0.04], [1.60, 0]
      ]);

      var sawEnv = tv(el, [
        [0.00, 0], [0.35, 0.20], [0.60, 0.35],
        [0.74, 0.90], [0.86, 1.00],
        [1.05, 0.85], [1.24, 0.40],
        [1.45, 0.10], [1.60, 0]
      ]);

      var vib = Math.sin(el * 54) * 2.4 * sawEnv;
      var lungeNorm = lungeZ * 5.0; // -0.35 ~ +1.05

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.y += sinkY * w;
        hips.obj.position.z += lungeZ * w;
      }

      b('hips', bodyPitch * 0.20, 0, 0, w);
      b('spine', bodyPitch * 0.38, 0, 0, w);
      b('chest', bodyPitch * 0.42 + vib * 0.25, 0, 0, w);

      // 視線は目標を捉え続ける
      b('neck', -bodyPitch * 0.32, 0, 0, w);
      b('head', -bodyPitch * 0.40, 0, 0, w);

      b('rightShoulder', armPitch * 0.10, 0, armPitch * 0.14, w);
      b('leftShoulder', armPitch * 0.10, 0, -armPitch * 0.14, w);

      b('rightUpperArm', -70 + armPitch + vib, 0, 5 + armPitch * 0.06, w);
      b('rightLowerArm', armPitch * 0.12, 0, 15 - armPitch * 0.10 + vib * 0.5, w);
      b('rightHand', armPitch * 0.16, 0, vib * 0.5, w);

      b('leftUpperArm', -72 + armPitch * 0.98 + vib * 0.85, 0, -6 - armPitch * 0.06, w);
      b('leftLowerArm', armPitch * 0.12, 0, -14 + armPitch * 0.10 - vib * 0.4, w);
      b('leftHand', armPitch * 0.14, 0, -vib * 0.4, w);

      b('rightUpperLeg', 14 * lungeNorm - sinkY * 90, 0, -6 * Math.abs(lungeNorm), w);
      b('rightLowerLeg', 2 - sinkY * 220, 0, 0, w);
      b('leftUpperLeg', -28 * lungeNorm + sinkY * 60, 0, 6 * Math.abs(lungeNorm), w);
      b('leftLowerLeg', 2 - sinkY * 240, 0, 0, w);
    }},

  // ==========================================================================
  // 3. 突き刺し (cs_thrust_stab / 1.50s)
  //    腰を落として先端を押し込み、振動と小刻みな前後動作で対象を削る。
  // ==========================================================================
  { id:'cs_thrust_stab', label:'【チェーンソー】突き刺し', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 溜め(0.00-0.36) -> 突き(0.36-0.58) -> 削り前後(0.58-1.10) -> 引き抜き戻り(1.10-1.50)
      var bodyYaw = tv(el, [
        [0.00, 0], [0.16, -22], [0.34, -30],
        [0.46, -6], [0.56, 8],
        [0.72, 4], [0.88, 10], [1.06, 6],
        [1.26, -8], [1.50, 0]
      ]);

      var bodyPitch = tv(el, [
        [0.00, 0], [0.18, 6], [0.34, 12],
        [0.48, 18], [0.58, 22],
        [0.72, 16], [0.86, 24], [1.04, 18],
        [1.26, 8], [1.50, 0]
      ]);

      var armThrust = tv(el, [
        [0.00, 0], [0.18, 20], [0.36, 28],
        [0.48, -12], [0.58, -22],
        [0.71, -12], [0.83, -24], [0.95, -13], [1.08, -22],
        [1.26, 8], [1.50, 0]
      ]);

      var elbowFold = tv(el, [
        [0.00, 0], [0.18, 18], [0.36, 26],
        [0.48, -6], [0.58, -11],
        [0.71, -4], [0.83, -12], [0.95, -5], [1.08, -10],
        [1.28, 6], [1.50, 0]
      ]);

      var stepZ = tv(el, [
        [0.00, 0], [0.16, -0.06], [0.34, -0.08],
        [0.46, 0.14], [0.58, 0.24],
        [0.71, 0.19], [0.83, 0.25], [0.95, 0.20], [1.08, 0.23],
        [1.26, 0.08], [1.50, 0]
      ]);

      var sawEnv = tv(el, [
        [0.00, 0], [0.32, 0.25], [0.48, 0.80],
        [0.60, 1.00], [0.85, 1.00], [1.08, 0.90],
        [1.30, 0.30], [1.50, 0]
      ]);

      var vib = Math.sin(el * 55) * 2.8 * sawEnv;
      var crouch = Math.abs(stepZ) * 4.0;
      var sink = -0.14 * (crouch > 1.0 ? 1.0 : crouch);

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.y += sink * w;
        hips.obj.position.z += stepZ * w;
      }

      b('hips', bodyPitch * 0.20, bodyYaw * 0.55, 0, w);
      b('spine', bodyPitch * 0.38, bodyYaw * 0.25, 0, w);
      b('chest', bodyPitch * 0.42 + vib * 0.3, bodyYaw * 0.20, 0, w);

      b('neck', -bodyPitch * 0.35, -bodyYaw * 0.45, 0, w);
      b('head', -bodyPitch * 0.42, -bodyYaw * 0.45, 0, w);

      b('rightShoulder', 0, -elbowFold * 0.25, 0, w);
      b('leftShoulder', 0, elbowFold * 0.20, 0, w);

      b('rightUpperArm', -70 + armThrust + vib, bodyYaw * 0.15, 5 - elbowFold * 0.15, w);
      b('rightLowerArm', 0, 0, 15 + elbowFold + vib * 0.6, w);
      b('rightHand', vib * 0.5, 0, vib * 0.6, w);

      b('leftUpperArm', -72 + armThrust * 0.95 + vib * 0.8, bodyYaw * 0.15, -6 + elbowFold * 0.15, w);
      b('leftLowerArm', 0, 0, -14 - elbowFold * 0.95 - vib * 0.5, w);
      b('leftHand', vib * 0.4, 0, -vib * 0.4, w);

      b('rightUpperLeg', 12 * stepZ * 4.0 + crouch * 10, -8 * crouch, -8 * crouch, w);
      b('rightLowerLeg', 2 + 42 * crouch, 0, 0, w);
      b('leftUpperLeg', -36 * stepZ * 4.0 - crouch * 14, 8 * crouch, 8 * crouch, w);
      b('leftLowerLeg', 2 + 54 * crouch, 0, 0, w);
    }},

  // ==========================================================================
  // 4. 回転斬り (cs_spin_slash / 1.80s)
  //    大きく逆捻り溜めから一気に大回転斬り。hips Y回転は±170度以内でSlerp反転回避。
  // ==========================================================================
  { id:'cs_spin_slash', label:'【チェーンソー】回転斬り', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 溜め(-138°) -> 大回転(+162°) -> フォロースルー(+165°->+142°) -> 戻り(0°)
      // 常に[-138, +165]内に収まるため±170度以内かつ180度境界を跨がずSlerp反転なし
      var hipYaw = tv(el, [
        [0.00, 0], [0.22, -88], [0.46, -138],
        [0.68, 15], [0.94, 162],
        [1.14, 165], [1.34, 142],
        [1.58, 58], [1.80, 0]
      ]);

      // 体幹上乗せ捻り（合計で380度以上の1回転超の回転斬りを表現）
      var torsoYaw = tv(el, [
        [0.00, 0], [0.22, -24], [0.46, -42],
        [0.70, 8], [0.96, 48],
        [1.16, 54], [1.36, 38],
        [1.58, 14], [1.80, 0]
      ]);

      // 腕は体幹より遅れて遠心力で大きく水平展開
      var armX = tv(el, [
        [0.00, 0], [0.26, 14], [0.50, 18],
        [0.74, -14], [1.00, -18],
        [1.20, -16], [1.40, -10],
        [1.62, -4], [1.80, 0]
      ]);

      var armY = tv(el, [
        [0.00, 0], [0.26, -26], [0.50, -45],
        [0.74, 12], [1.02, 58],
        [1.22, 62], [1.42, 42],
        [1.62, 16], [1.80, 0]
      ]);

      var sinkY = tv(el, [
        [0.00, 0], [0.22, -0.08], [0.46, -0.12],
        [0.72, -0.14], [0.96, -0.15],
        [1.18, -0.13], [1.38, -0.10],
        [1.60, -0.04], [1.80, 0]
      ]);

      var sawEnv = tv(el, [
        [0.00, 0], [0.44, 0.30], [0.72, 0.95],
        [1.02, 1.00], [1.28, 0.65],
        [1.55, 0.20], [1.80, 0]
      ]);

      var vib = Math.sin(el * 52) * 2.3 * sawEnv;
      var spinIntensity = -sinkY * 6.5; // 0 ~ ~0.98

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.y += sinkY * w;
        hips.obj.position.z += (0.08 * spinIntensity) * w;
      }

      b('hips', 12 * spinIntensity, hipYaw, -armY * 0.08, w);
      b('spine', 8 * spinIntensity, torsoYaw * 0.45, -armY * 0.06, w);
      b('chest', 8 * spinIntensity + vib * 0.2, torsoYaw * 0.55, -armY * 0.08, w);

      // 回転中もできる限り頭を目標方向へ残す補正（首限界内にスケーリング）
      b('neck', -8 * spinIntensity, -torsoYaw * 0.55 - hipYaw * 0.18, 0, w);
      b('head', -8 * spinIntensity, -torsoYaw * 0.60 - hipYaw * 0.22, 0, w);

      b('rightShoulder', 0, armY * 0.14, 0, w);
      b('leftShoulder', 0, armY * 0.12, 0, w);

      b('rightUpperArm', -70 + armX + vib, armY, 5 - armY * 0.22, w);
      b('rightLowerArm', 0, armY * 0.18, 15 - Math.abs(armY) * 0.12 + vib * 0.5, w);
      b('rightHand', 0, armY * 0.10, vib * 0.5, w);

      b('leftUpperArm', -72 + armX * 0.95 + vib * 0.8, armY * 0.90, -6 - armY * 0.20, w);
      b('leftLowerArm', 0, armY * 0.15, -14 + Math.abs(armY) * 0.10 - vib * 0.4, w);
      b('leftHand', 0, armY * 0.08, -vib * 0.4, w);

      b('rightUpperLeg', -22 * spinIntensity, -10 * spinIntensity, -10 * spinIntensity, w);
      b('rightLowerLeg', 2 + 44 * spinIntensity, 0, 0, w);
      b('leftUpperLeg', -22 * spinIntensity, 10 * spinIntensity, 10 * spinIntensity, w);
      b('leftLowerLeg', 2 + 44 * spinIntensity, 0, 0, w);
    }},

  // ==========================================================================
  // 5. ジャンプ切り下ろし (cs_air_slam / 1.70s)
  //    深くしゃがみ跳躍し、空中で大上段振りかぶり、着地と同時に叩きつける。
  // ==========================================================================
  { id:'cs_air_slam', label:'【チェーンソー】ジャンプ切り下ろし', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 溜めしゃがみ(0.00-0.32) -> 跳躍振りかぶり(0.32-0.78) -> 急降下叩きつけ(0.78-1.06) -> 余韻戻り(1.06-1.70)
      var jumpY = tv(el, [
        [0.00, 0], [0.16, -0.12], [0.32, -0.18],
        [0.52, 0.34], [0.76, 0.62],
        [0.94, 0.14], [1.04, -0.20],
        [1.22, -0.12], [1.38, -0.13],
        [1.54, -0.05], [1.70, 0]
      ]);

      var bodyPitch = tv(el, [
        [0.00, 0], [0.16, 16], [0.32, 24],
        [0.54, -14], [0.76, -24],
        [0.94, 16], [1.04, 34],
        [1.22, 30], [1.38, 22],
        [1.54, 8], [1.70, 0]
      ]);

      // 腕は体幹より0.04s遅れて頭上(-154°)まで振りかぶり、着地叩きつけ(-16°)
      var armPitch = tv(el, [
        [0.00, 0], [0.18, 14], [0.34, 22],
        [0.58, -62], [0.80, -84],
        [0.96, -12], [1.08, 52],
        [1.26, 54], [1.42, 38],
        [1.56, 12], [1.70, 0]
      ]);

      var legBend = tv(el, [
        [0.00, 0], [0.16, 0.65], [0.32, 1.00],
        [0.54, 0.35], [0.76, 0.65],
        [0.94, 0.25], [1.04, 1.05],
        [1.22, 0.70], [1.38, 0.65],
        [1.54, 0.25], [1.70, 0]
      ]);

      var lungeZ = tv(el, [
        [0.00, 0], [0.16, -0.04], [0.32, -0.06],
        [0.56, 0.08], [0.78, 0.14],
        [1.04, 0.20], [1.24, 0.21],
        [1.40, 0.16], [1.56, 0.06], [1.70, 0]
      ]);

      var sawEnv = tv(el, [
        [0.00, 0], [0.34, 0.25], [0.76, 0.60],
        [1.04, 1.00], [1.26, 0.85],
        [1.45, 0.35], [1.70, 0]
      ]);

      var vib = Math.sin(el * 54) * 2.5 * sawEnv;

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.y += jumpY * w;
        hips.obj.position.z += lungeZ * w;
      }

      b('hips', bodyPitch * 0.22, 0, 0, w);
      b('spine', bodyPitch * 0.38, 0, 0, w);
      b('chest', bodyPitch * 0.40 + vib * 0.25, 0, 0, w);

      b('neck', -bodyPitch * 0.34, 0, 0, w);
      b('head', -bodyPitch * 0.40, 0, 0, w);

      b('rightShoulder', armPitch * 0.10, 0, armPitch * 0.12, w);
      b('leftShoulder', armPitch * 0.10, 0, -armPitch * 0.12, w);

      b('rightUpperArm', -70 + armPitch + vib, 0, 5 + armPitch * 0.05, w);
      b('rightLowerArm', armPitch * 0.10, 0, 15 - armPitch * 0.08 + vib * 0.5, w);
      b('rightHand', armPitch * 0.14, 0, vib * 0.5, w);

      b('leftUpperArm', -72 + armPitch * 0.98 + vib * 0.85, 0, -6 - armPitch * 0.05, w);
      b('leftLowerArm', armPitch * 0.10, 0, -14 + armPitch * 0.08 - vib * 0.4, w);
      b('leftHand', armPitch * 0.12, 0, -vib * 0.4, w);

      b('rightUpperLeg', -42 * legBend + lungeZ * 30, 0, -8 * legBend, w);
      b('rightLowerLeg', 2 + 86 * legBend, 0, 0, w);
      b('leftUpperLeg', -52 * legBend - lungeZ * 45, 0, 8 * legBend, w);
      b('leftLowerLeg', 2 + 94 * legBend, 0, 0, w);
    }},

  // ==========================================================================
  // 6. 引き切り (cs_pull_cut / 1.60s)
  //    刃を押し当ててから手前に引く。噛み込みによる抵抗感（速度の緩急）と振動。
  // ==========================================================================
  { id:'cs_pull_cut', label:'【チェーンソー】引き切り', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 溜め押し当て(0.00-0.38) -> 抵抗・引き切り(0.38-1.06) -> フォロースルー(1.06-1.36) -> 戻り(1.36-1.60)
      var bodyPitch = tv(el, [
        [0.00, 0], [0.20, 14], [0.38, 20],
        [0.54, 12], [0.68, 8],
        [0.88, -6], [1.06, -12],
        [1.22, -8], [1.36, -2],
        [1.48, 2], [1.60, 0]
      ]);

      var bodyYaw = tv(el, [
        [0.00, 0], [0.20, 10], [0.38, 14],
        [0.54, -4], [0.68, -12],
        [0.88, -36], [1.06, -46],
        [1.22, -42], [1.36, -28],
        [1.48, -10], [1.60, 0]
      ]);

      // 腕は抵抗で一瞬詰まり（0.56->0.70）、その後グッと引き切る
      var armPullX = tv(el, [
        [0.00, 0], [0.22, -16], [0.40, -24],
        [0.56, -8], [0.70, -4],
        [0.90, 24], [1.08, 34],
        [1.24, 30], [1.38, 18],
        [1.50, 6], [1.60, 0]
      ]);

      var elbowBend = tv(el, [
        [0.00, 0], [0.22, -8], [0.40, -11],
        [0.56, 2], [0.70, 5],
        [0.90, 26], [1.08, 35],
        [1.24, 30], [1.38, 18],
        [1.50, 6], [1.60, 0]
      ]);

      var shiftZ = tv(el, [
        [0.00, 0], [0.20, 0.14], [0.38, 0.18],
        [0.54, 0.10], [0.68, 0.08],
        [0.88, -0.06], [1.06, -0.10],
        [1.22, -0.08], [1.36, -0.04],
        [1.48, -0.01], [1.60, 0]
      ]);

      var sawEnv = tv(el, [
        [0.00, 0], [0.34, 0.65], [0.54, 0.95],
        [0.72, 1.00], [0.96, 1.00],
        [1.14, 0.70], [1.36, 0.25], [1.60, 0]
      ]);

      var vib = Math.sin(el * 56) * 2.9 * sawEnv;
      var crouch = Math.abs(shiftZ) * 4.5 + Math.abs(bodyYaw) * 0.012;
      var sink = -0.11 * (crouch > 1.0 ? 1.0 : crouch);

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.y += sink * w;
        hips.obj.position.z += shiftZ * w;
      }

      b('hips', bodyPitch * 0.22, bodyYaw * 0.50, 0, w);
      b('spine', bodyPitch * 0.38, bodyYaw * 0.25, 0, w);
      b('chest', bodyPitch * 0.40 + vib * 0.3, bodyYaw * 0.25, 0, w);

      b('neck', -bodyPitch * 0.35, -bodyYaw * 0.42, 0, w);
      b('head', -bodyPitch * 0.42, -bodyYaw * 0.45, 0, w);

      b('rightShoulder', 0, -elbowBend * 0.35, 0, w);
      b('leftShoulder', 0, elbowBend * 0.25, 0, w);

      b('rightUpperArm', -70 + armPullX + vib, bodyYaw * 0.18, 5 - elbowBend * 0.12, w);
      b('rightLowerArm', 0, 0, 15 + elbowBend + vib * 0.6, w);
      b('rightHand', vib * 0.4, 0, vib * 0.6, w);

      b('leftUpperArm', -72 + armPullX * 0.92 + vib * 0.85, bodyYaw * 0.16, -6 + elbowBend * 0.12, w);
      b('leftLowerArm', 0, 0, -14 - elbowBend * 0.92 - vib * 0.5, w);
      b('leftHand', vib * 0.3, 0, -vib * 0.5, w);

      b('rightUpperLeg', -20 * crouch + shiftZ * 55, -8 * crouch, -8 * crouch, w);
      b('rightLowerLeg', 2 + 44 * crouch, 0, 0, w);
      b('leftUpperLeg', -24 * crouch - shiftZ * 75, 8 * crouch, 8 * crouch, w);
      b('leftLowerLeg', 2 + 42 * crouch, 0, 0, w);
    }},

  // ==========================================================================
  // 7. 地面擦り (cs_ground_drag / 1.80s)
  //    低い構えで刃先を地面に擦り火花を散らしながら横に薙ぐ威嚇動作。
  // ==========================================================================
  { id:'cs_ground_drag', label:'【チェーンソー】地面擦り', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 溜め降ろし(0.00-0.44) -> 地面擦り横薙ぎ(0.44-1.20) -> 威嚇構え(1.20-1.50) -> 戻り(1.50-1.80)
      var crouchY = tv(el, [
        [0.00, 0], [0.22, -0.16], [0.42, -0.22],
        [0.72, -0.24], [1.02, -0.23],
        [1.22, -0.18], [1.44, -0.14],
        [1.62, -0.06], [1.80, 0]
      ]);

      var sweepYaw = tv(el, [
        [0.00, 0], [0.22, -32], [0.44, -48],
        [0.74, 4], [1.06, 58],
        [1.24, 62], [1.44, 46],
        [1.62, 18], [1.80, 0]
      ]);

      var bodyLeanX = tv(el, [
        [0.00, 0], [0.22, 16], [0.44, 24],
        [0.74, 26], [1.06, 22],
        [1.24, 18], [1.44, 14],
        [1.62, 6], [1.80, 0]
      ]);

      // 腕は体幹より遅れて地面スレスレまで下ろし、左上がりで威嚇止め
      var armDownX = tv(el, [
        [0.00, 0], [0.24, 36], [0.46, 50],
        [0.76, 52], [1.08, 28],
        [1.26, 16], [1.46, 18],
        [1.64, 8], [1.80, 0]
      ]);

      var armSweepY = tv(el, [
        [0.00, 0], [0.24, -28], [0.46, -42],
        [0.76, 6], [1.08, 52],
        [1.26, 56], [1.46, 40],
        [1.64, 14], [1.80, 0]
      ]);

      var sawEnv = tv(el, [
        [0.00, 0], [0.40, 0.55], [0.65, 1.00],
        [0.95, 1.00], [1.16, 0.80],
        [1.42, 0.30], [1.64, 0.10], [1.80, 0]
      ]);

      var vib = Math.sin(el * 54) * 2.6 * sawEnv;
      var lowRatio = -crouchY * 4.0; // 0 ~ ~0.96

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.y += crouchY * w;
        hips.obj.position.z += (0.10 * lowRatio) * w;
      }

      b('hips', bodyLeanX * 0.25, sweepYaw * 0.55, -sweepYaw * 0.08, w);
      b('spine', bodyLeanX * 0.35, sweepYaw * 0.22, -armSweepY * 0.08, w);
      b('chest', bodyLeanX * 0.40 + vib * 0.2, sweepYaw * 0.23, -armSweepY * 0.10, w);

      // 敵を睨みつける視線維持
      b('neck', -bodyLeanX * 0.42, -sweepYaw * 0.44, 0, w);
      b('head', -bodyLeanX * 0.46, -sweepYaw * 0.48, armSweepY * 0.06, w);

      b('rightShoulder', 0, armSweepY * 0.12, -armDownX * 0.14, w);
      b('leftShoulder', 0, armSweepY * 0.10, armDownX * 0.12, w);

      b('rightUpperArm', -70 + armDownX + vib, armSweepY, 5 - armSweepY * 0.18, w);
      b('rightLowerArm', 0, armSweepY * 0.14, 15 - armDownX * 0.18 + vib * 0.5, w);
      b('rightHand', 10 * lowRatio, armSweepY * 0.10, vib * 0.6, w);

      b('leftUpperArm', -72 + armDownX * 0.88 + vib * 0.8, armSweepY * 0.90, -6 - armSweepY * 0.16, w);
      b('leftLowerArm', 0, armSweepY * 0.12, -14 + armDownX * 0.16 - vib * 0.4, w);
      b('leftHand', 8 * lowRatio, armSweepY * 0.08, -vib * 0.4, w);

      b('rightUpperLeg', -42 * lowRatio + sweepYaw * 0.14, -10 * lowRatio, -12 * lowRatio, w);
      b('rightLowerLeg', 2 + 82 * lowRatio, 0, 0, w);
      b('leftUpperLeg', -44 * lowRatio - sweepYaw * 0.14, 10 * lowRatio, 12 * lowRatio, w);
      b('leftLowerLeg', 2 + 84 * lowRatio, 0, 0, w);
    }},

  // ==========================================================================
  // 8. 構えループ (cs_rev_stance_loop / 2.00s / loop:true)
  //    攻撃的な低重心の構えで、時々スロットルを煽る。duration基準整数倍周期で完全一致。
  // ==========================================================================
  { id:'cs_rev_stance_loop', label:'【チェーンソー】構えループ', loop:true, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 全trackValの始点(0.00)と終点(2.00)を厳密一致
      // 構え待機(0.00-0.22) -> 大煽り(0.22-0.58) -> 余韻(0.58-1.00) -> 小煽り戻り(1.00-2.00)
      var revPulse = tv(el, [
        [0.00, 0.00], [0.20, 0.05], [0.38, 0.92], [0.54, 1.00],
        [0.76, 0.12], [1.00, 0.00], [1.18, 0.65], [1.34, 0.75],
        [1.58, 0.10], [1.80, 0.02], [2.00, 0.00]
      ]);

      var aggroPitch = tv(el, [
        [0.00, 10], [0.22, 12], [0.42, 4], [0.58, 6],
        [0.80, 13], [1.00, 10], [1.20, 6], [1.38, 8],
        [1.62, 12], [1.82, 11], [2.00, 10]
      ]);

      // 腕は体幹より0.04s遅れてスロットル吹かしに連動して跳ね上がる
      var armRevX = tv(el, [
        [0.00, 2], [0.22, 4], [0.42, -12], [0.58, -14],
        [0.80, 3], [1.00, 2], [1.20, -8], [1.38, -10],
        [1.62, 3], [1.82, 2], [2.00, 2]
      ]);

      var throttleHand = tv(el, [
        [0.00, 0], [0.20, 2], [0.38, -16], [0.54, -18],
        [0.76, -2], [1.00, 0], [1.18, -12], [1.34, -14],
        [1.58, -2], [1.80, 0], [2.00, 0]
      ]);

      var stanceBob = tv(el, [
        [0.00, -0.06], [0.22, -0.07], [0.42, -0.04], [0.58, -0.05],
        [0.80, -0.07], [1.00, -0.06], [1.20, -0.05], [1.38, -0.05],
        [1.62, -0.07], [1.82, -0.06], [2.00, -0.06]
      ]);

      // duration=2.00 の整数倍周期関数（el=0とel=2.00で sin=0, cos=1 で完全一致）
      var breath = Math.sin(el * Math.PI);        // 1周期 / 2.00s
      var sway   = Math.sin(el * Math.PI * 2);    // 2周期 / 2.00s
      // 16周期 / 2.00s => 16 * PI ≈ 50.265 rad/s (48〜56範囲内かつ両端で0)
      var vib    = Math.sin(el * Math.PI * 16) * (0.9 + 1.9 * revPulse);

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.x += (sway * 0.015) * w;
        hips.obj.position.y += (stanceBob + breath * 0.008) * w;
        hips.obj.position.z += (0.04 + revPulse * 0.02) * w;
      }

      b('hips', aggroPitch * 0.25, -16 + sway * 2.5, sway * 1.5, w);
      b('spine', aggroPitch * 0.35, -6, 0, w);
      b('chest', aggroPitch * 0.40 + breath * 1.8 + vib * 0.2, -6 + revPulse * 4, 0, w);

      // 正面を睨む視線補正
      b('neck', -aggroPitch * 0.40 - breath * 0.8, 12 - sway * 1.2, 0, w);
      b('head', -aggroPitch * 0.45 - breath * 0.8, 14 - sway * 1.2, 0, w);

      b('rightShoulder', -revPulse * 4, 0, revPulse * 3, w);
      b('leftShoulder', -revPulse * 3, 0, -revPulse * 3, w);

      b('rightUpperArm', -70 + armRevX + vib, -4, 5 - revPulse * 2, w);
      b('rightLowerArm', 0, 0, 15 + 6 + revPulse * 4 + vib * 0.5, w);
      b('rightHand', throttleHand * 0.4, 0, throttleHand + vib * 0.6, w);

      b('leftUpperArm', -72 + armRevX * 0.90 + vib * 0.8, -4, -6 + revPulse * 2, w);
      b('leftLowerArm', 0, 0, -14 - 6 - revPulse * 4 - vib * 0.4, w);
      b('leftHand', 0, 0, -vib * 0.4, w);

      b('rightUpperLeg', -12 - revPulse * 3, -8, -8, w);
      b('rightLowerLeg', 2 + 28 + revPulse * 4, 0, 0, w);
      b('leftUpperLeg', -18 - revPulse * 3, 8, 8, w);
      b('leftLowerLeg', 2 + 30 + revPulse * 4, 0, 0, w);
    }},

  // ==========================================================================
  // 9. 肩担ぎ歩行ループ (cs_shoulder_carry_loop / 1.60s / loop:true)
  //    右肩にチェーンソーを担いで腕を固定し、力強い上下動で歩くループ。
  // ==========================================================================
  { id:'cs_shoulder_carry_loop', label:'【チェーンソー】肩担ぎ歩行ループ', loop:true, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      // 全trackValの始点(0.00)と終点(1.60)を厳密一致
      var walkY = tv(el, [
        [0.00, -0.02], [0.18, -0.06], [0.40, 0.01], [0.60, -0.04],
        [0.80, -0.02], [0.98, -0.06], [1.20, 0.01], [1.40, -0.04],
        [1.60, -0.02]
      ]);

      var lLegX = tv(el, [
        [0.00, -14], [0.20, -2], [0.40, 10], [0.60, 18],
        [0.80, 14], [1.00, -8], [1.20, -26], [1.40, -22],
        [1.60, -14]
      ]);

      var lKneeX = tv(el, [
        [0.00, 18], [0.20, 14], [0.40, 6], [0.60, 8],
        [0.80, 18], [1.00, 46], [1.18, 54], [1.40, 14],
        [1.60, 18]
      ]);

      var rLegX = tv(el, [
        [0.00, 14], [0.20, -8], [0.40, -26], [0.60, -22],
        [0.80, -14], [1.00, -2], [1.20, 10], [1.40, 18],
        [1.60, 14]
      ]);

      var rKneeX = tv(el, [
        [0.00, 18], [0.20, 46], [0.38, 54], [0.60, 14],
        [0.80, 18], [1.00, 14], [1.20, 6], [1.40, 8],
        [1.60, 18]
      ]);

      var hipTwistY = tv(el, [
        [0.00, -6], [0.20, 0], [0.40, 6], [0.60, 8],
        [0.80, 6], [1.00, 0], [1.20, -6], [1.40, -8],
        [1.60, -6]
      ]);

      // duration=1.60 の整数倍周期 (13周期 => 51.051 rad/s、両端で0)
      var vib = Math.sin(el * Math.PI * 16.25) * 1.5;

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.x += (-hipTwistY * 0.0025) * w;
        hips.obj.position.y += walkY * w;
      }

      b('hips', 4 + walkY * 40, hipTwistY, hipTwistY * 0.35, w);
      b('spine', 4, -hipTwistY * 0.45, -hipTwistY * 0.25, w);
      b('chest', 2 + vib * 0.15, -hipTwistY * 0.45, -hipTwistY * 0.20, w);

      b('neck', -3, hipTwistY * 0.20, 0, w);
      b('head', -3 - walkY * 35, hipTwistY * 0.25, 0, w);

      // 右腕は右肩へチェーンソーを担いだ状態で安定固定（歩行の上下重みとアイドリング微振動のみ）
      b('rightShoulder', -4, 0, -6 + walkY * 25, w);
      b('rightUpperArm', -122 + walkY * 45 + vib, -18, -12, w);
      b('rightLowerArm', -24, 0, 78 + vib * 0.4, w);
      b('rightHand', 8, -10, vib * 0.4, w);

      // 左腕も大きく振らず体側・腰付近で安定固定
      b('leftShoulder', 2, 0, 2, w);
      b('leftUpperArm', -10 + rLegX * 0.15, 0, 10, w);
      b('leftLowerArm', 0, 0, -20, w);
      b('leftHand', 0, 0, 0, w);

      b('rightUpperLeg', rLegX, 0, -3, w);
      b('rightLowerLeg', 2 + rKneeX, 0, 0, w);
      b('leftUpperLeg', lLegX, 0, 3, w);
      b('leftLowerLeg', 2 + lKneeX, 0, 0, w);
    }},

  // ==========================================================================
  // 10. フィニッシュ (cs_finisher / 2.60s)
  //     長い溜め(1.10s) -> 一瞬の全力大振り(0.28s) -> 長い余韻(0.77s) -> 戻り(0.45s)。
  // ==========================================================================
  { id:'cs_finisher', label:'【チェーンソー】フィニッシュ', loop:false, duration:2.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, bo = c.bones, hips = bo.hips;

      var hipYaw = tv(el, [
        [0.00, 0], [0.30, -38], [0.65, -66], [0.95, -74], [1.10, -76],
        [1.24, 20], [1.38, 76],
        [1.62, 82], [1.90, 74], [2.15, 62],
        [2.38, 24], [2.60, 0]
      ]);

      var torsoYaw = tv(el, [
        [0.00, 0], [0.32, -26], [0.70, -48], [1.10, -56],
        [1.25, 16], [1.40, 58],
        [1.65, 64], [1.92, 50], [2.16, 36],
        [2.38, 12], [2.60, 0]
      ]);

      var bodyPitch = tv(el, [
        [0.00, 0], [0.30, 8], [0.70, -8], [1.10, -14],
        [1.24, 22], [1.38, 32],
        [1.62, 28], [1.90, 24], [2.15, 18],
        [2.38, 6], [2.60, 0]
      ]);

      // 腕は体幹より0.04s遅れて爆発的に振り抜く
      var armX = tv(el, [
        [0.00, 0], [0.34, 10], [0.74, -56], [1.00, -70], [1.14, -74],
        [1.28, -4], [1.42, 42],
        [1.66, 44], [1.94, 34], [2.18, 24],
        [2.40, 8], [2.60, 0]
      ]);

      var armY = tv(el, [
        [0.00, 0], [0.34, -28], [0.74, -48], [1.14, -58],
        [1.28, 14], [1.42, 66],
        [1.66, 70], [1.94, 56], [2.18, 40],
        [2.40, 14], [2.60, 0]
      ]);

      var stepZ = tv(el, [
        [0.00, 0], [0.30, -0.05], [0.70, -0.08], [1.10, -0.08],
        [1.24, 0.16], [1.38, 0.26],
        [1.62, 0.25], [1.90, 0.22], [2.15, 0.16],
        [2.38, 0.06], [2.60, 0]
      ]);

      var sawEnv = tv(el, [
        [0.00, 0], [0.55, 0.35], [0.95, 0.75], [1.12, 0.90],
        [1.28, 1.00], [1.55, 0.90], [1.90, 0.45],
        [2.20, 0.15], [2.60, 0]
      ]);

      var vib = Math.sin(el * 54) * 2.7 * sawEnv;
      var stance = Math.abs(hipYaw) * 0.011 + Math.abs(stepZ) * 1.2;
      if (stance > 1.0) stance = 1.0;
      var sink = -0.18 * stance;

      if (hips && hips.obj && hips.obj.position) {
        hips.obj.position.x += Math.sin(hipYaw * 0.01745) * 0.06 * w;
        hips.obj.position.y += sink * w;
        hips.obj.position.z += stepZ * w;
      }

      b('hips', bodyPitch * 0.22, hipYaw, -hipYaw * 0.07, w);
      b('spine', bodyPitch * 0.38, torsoYaw * 0.45, -armY * 0.08, w);
      b('chest', bodyPitch * 0.40 + vib * 0.25, torsoYaw * 0.55, -armY * 0.10, w);

      // 全身大振り中も対象を見据える視線補正
      b('neck', -bodyPitch * 0.36, -torsoYaw * 0.46 - hipYaw * 0.18, 0, w);
      b('head', -bodyPitch * 0.42, -torsoYaw * 0.50 - hipYaw * 0.22, armY * 0.06, w);

      b('rightShoulder', armX * 0.10, armY * 0.14, armX * 0.12, w);
      b('leftShoulder', armX * 0.10, armY * 0.12, -armX * 0.10, w);

      b('rightUpperArm', -70 + armX + vib, armY + vib * 0.4, 5 - armY * 0.18, w);
      b('rightLowerArm', armX * 0.12, armY * 0.16, 15 - armX * 0.16 + vib * 0.5, w);
      b('rightHand', armX * 0.12, armY * 0.10, vib * 0.6, w);

      b('leftUpperArm', -72 + armX * 0.96 + vib * 0.85, armY * 0.92, -6 - armY * 0.16, w);
      b('leftLowerArm', armX * 0.12, armY * 0.14, -14 + armX * 0.14 - vib * 0.4, w);
      b('leftHand', armX * 0.10, armY * 0.08, -vib * 0.4, w);

      b('rightUpperLeg', -20 * stance + stepZ * 60 + hipYaw * 0.12, -10 * stance, -10 * stance, w);
      b('rightLowerLeg', 2 + 54 * stance, 0, 0, w);
      b('leftUpperLeg', -26 * stance - stepZ * 95 - hipYaw * 0.12, 10 * stance, 10 * stance, w);
      b('leftLowerLeg', 2 + 58 * stance, 0, 0, w);
    }}

]);
})(window.VRMViewer = window.VRMViewer || {});